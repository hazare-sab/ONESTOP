import json
import os
import unittest
from unittest.mock import patch

from app import create_app
from scanner.message_checks import check_message
from scanner.url_checks import scan_url


class FakeResponse:
    def __init__(self, value):
        self.value = value

    def __enter__(self):
        return self

    def __exit__(self, exc_type, exc_value, traceback):
        return False

    def read(self):
        return json.dumps(self.value).encode("utf-8")


class UrlScannerTests(unittest.TestCase):
    def test_domain_without_obvious_signals_does_not_claim_to_be_safe(self):
        with patch.dict(os.environ, {}, clear=True):
            result = scan_url("https://example.com")

        self.assertEqual(result["risk"], "LOW")
        self.assertEqual(result["reputation"]["status"], "not_configured")
        self.assertIn("does not prove", result["advice"])
        self.assertNotIn("safe", result["reputation"]["message"].lower())

    def test_brand_lookalike_is_high_risk(self):
        with patch.dict(os.environ, {}, clear=True):
            result = scan_url("paypal-security.example")

        self.assertEqual(result["risk"], "HIGH")
        self.assertTrue(any("not the usual paypal.com" in item["message"] for item in result["findings"]))

    def test_private_ip_is_flagged_and_not_sent_to_reputation_provider(self):
        with patch.dict(os.environ, {"GOOGLE_SAFE_BROWSING_API_KEY": "test-key"}):
            with patch("scanner.url_checks.urlopen") as open_url:
                result = scan_url("http://127.0.0.1")

        open_url.assert_not_called()
        self.assertEqual(result["risk"], "HIGH")
        self.assertEqual(result["reputation"]["status"], "not_checked")

    def test_live_provider_match_is_reported(self):
        with patch.dict(os.environ, {"GOOGLE_SAFE_BROWSING_API_KEY": "test-key"}):
            with patch(
                "scanner.url_checks.urlopen",
                return_value=FakeResponse({"matches": [{"threatType": "SOCIAL_ENGINEERING"}]}),
            ) as open_url:
                result = scan_url("https://example.com")

        self.assertEqual(result["risk"], "HIGH")
        self.assertEqual(result["reputation"]["status"], "checked")
        self.assertTrue(result["reputation"]["match_found"])
        request = open_url.call_args.args[0]
        body = json.loads(request.data)
        self.assertIn("threatEntryTypes", body["threatInfo"])
        self.assertNotIn(" threatEntryTypes", body["threatInfo"])

    def test_provider_failure_is_not_reported_as_a_clean_result(self):
        with patch.dict(os.environ, {"GOOGLE_SAFE_BROWSING_API_KEY": "test-key"}):
            with patch("scanner.url_checks.urlopen", side_effect=OSError("offline")):
                result = scan_url("https://example.com")

        self.assertEqual(result["risk"], "LOW")
        self.assertEqual(result["reputation"]["status"], "unavailable")
        self.assertIn("no live result", result["reputation"]["message"])

    def test_local_hostname_is_not_sent_to_reputation_provider(self):
        with patch.dict(os.environ, {"GOOGLE_SAFE_BROWSING_API_KEY": "test-key"}):
            with patch("scanner.url_checks.urlopen") as open_url:
                result = scan_url("http://printer.local")

        open_url.assert_not_called()
        self.assertEqual(result["risk"], "HIGH")
        self.assertEqual(result["reputation"]["status"], "not_checked")

    def test_ipv6_url_is_normalized_with_brackets(self):
        with patch.dict(os.environ, {}, clear=True):
            result = scan_url("http://[2606:4700:4700::1111]")

        self.assertEqual(result["url"], "http://[2606:4700:4700::1111]/")

    def test_invalid_and_credential_bearing_urls_are_rejected(self):
        with self.assertRaises(ValueError):
            scan_url("javascript:alert(1)")
        with self.assertRaises(ValueError):
            scan_url("https://user:password@example.com")


class MessageCheckerTests(unittest.TestCase):
    def test_urgent_payment_and_code_request_is_high_risk(self):
        result = check_message(
            "Urgent! Your bank account is blocked. Send payment now and reply with your OTP."
        )
        self.assertEqual(result["risk"], "HIGH")
        self.assertGreaterEqual(len(result["findings"]), 3)

    def test_link_is_not_misrepresented_as_verified(self):
        result = check_message("Please review this: https://example.com")
        self.assertEqual(result["link_count"], 1)
        self.assertTrue(any("has not opened or verified" in item["message"] for item in result["findings"]))


class ApplicationTests(unittest.TestCase):
    def setUp(self):
        self.app = create_app()
        self.app.config["SUPABASE_URL"] = ""
        self.app.config["SUPABASE_ANON_KEY"] = ""
        self.client = self.app.test_client()

    def test_auth_config_reports_missing_supabase_settings(self):
        response = self.client.get("/api/auth/config")
        self.assertEqual(response.status_code, 200)
        self.assertFalse(response.get_json()["configured"])

    def test_invalid_supabase_url_is_reported_as_unconfigured(self):
        self.app.config["SUPABASE_URL"] = "https://[invalid"
        self.app.config["SUPABASE_ANON_KEY"] = "public-test-key"
        response = self.client.get("/api/auth/config")
        self.assertEqual(response.status_code, 200)
        self.assertFalse(response.get_json()["configured"])

    def test_scan_route_requires_a_sign_in_token(self):
        response = self.client.post("/api/scan-url", json={"url": ""})
        self.assertEqual(response.status_code, 401)
        self.assertIn("sign in", response.get_json()["error"].lower())

    def test_message_route_requires_a_sign_in_token(self):
        response = self.client.post(
            "/api/check-message",
            json={"message": "Urgent: send money now"},
        )
        self.assertEqual(response.status_code, 401)

    def test_demo_can_use_both_scanners_without_supabase(self):
        with patch("app.scan_url", return_value={"risk": "LOW"}) as scan:
            url_response = self.client.post(
                "/api/scan-url",
                json={"url": "https://example.com"},
                headers={"X-Onestop-Demo": "true"},
            )
        with patch("app.check_message", return_value={"risk": "LOW"}) as check:
            message_response = self.client.post(
                "/api/check-message",
                json={"message": "Hello"},
                headers={"X-Onestop-Demo": "true"},
            )

        scan.assert_called_once_with("https://example.com")
        check.assert_called_once_with("Hello")
        self.assertEqual(url_response.status_code, 200)
        self.assertEqual(message_response.status_code, 200)

    def test_authenticated_scan_route_checks_input(self):
        self.app.config["SUPABASE_URL"] = "https://project.supabase.co"
        self.app.config["SUPABASE_ANON_KEY"] = "public-test-key"
        with patch("app.urlopen", return_value=FakeResponse({"id": "test-user"})):
            response = self.client.post(
                "/api/scan-url",
                json={"url": ""},
                headers={"Authorization": "Bearer header.payload.signature"},
            )

        self.assertEqual(response.status_code, 400)
        self.assertIn("Please enter", response.get_json()["error"])

    def test_scan_route_reports_auth_provider_unavailable(self):
        self.app.config["SUPABASE_URL"] = "https://project.supabase.co"
        self.app.config["SUPABASE_ANON_KEY"] = "public-test-key"
        with patch("app.urlopen", side_effect=OSError("offline")):
            response = self.client.post(
                "/api/scan-url",
                json={"url": "https://example.com"},
                headers={"Authorization": "Bearer header.payload.signature"},
            )

        self.assertEqual(response.status_code, 503)
        self.assertIn("temporarily unavailable", response.get_json()["error"])

    def test_malformed_bearer_token_is_rejected_before_provider_request(self):
        self.app.config["SUPABASE_URL"] = "https://project.supabase.co"
        self.app.config["SUPABASE_ANON_KEY"] = "public-test-key"
        with patch("app.urlopen") as open_url:
            response = self.client.post(
                "/api/scan-url",
                json={"url": "https://example.com"},
                headers={"Authorization": "Bearer not-a-jwt"},
            )

        open_url.assert_not_called()
        self.assertEqual(response.status_code, 401)

    def test_homepage_and_headers_are_available(self):
        response = self.client.get("/")
        self.assertEqual(response.status_code, 200)
        self.assertIn(b"Create your ONESTOP account", response.data)
        self.assertEqual(response.headers["X-Frame-Options"], "DENY")
        self.assertIn("cdn.jsdelivr.net", response.headers["Content-Security-Policy"])

    def test_vscode_preview_flag_relaxes_frame_headers_for_local_preview(self):
        with patch.dict(os.environ, {"ONESTOP_VSCODE_PREVIEW": "1"}):
            preview_app = create_app()
        client = preview_app.test_client()
        response = client.get("/")
        self.assertEqual(response.status_code, 200)
        self.assertNotIn("X-Frame-Options", response.headers)
        self.assertIn("vscode-webview:", response.headers["Content-Security-Policy"])


if __name__ == "__main__":
    unittest.main()
