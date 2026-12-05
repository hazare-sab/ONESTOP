import ipaddress
import json
import os
import re
from urllib.error import HTTPError, URLError
from urllib.parse import urlencode, urlsplit, urlunsplit
from urllib.request import Request, urlopen


MAX_URL_LENGTH = 2048
REPUTATION_ENDPOINT = "https://safebrowsing.googleapis.com/v4/threatMatches:find"
KNOWN_BRANDS = {
    "amazon": "amazon.com",
    "apple": "apple.com",
    "facebook": "facebook.com",
    "google": "google.com",
    "microsoft": "microsoft.com",
    "paypal": "paypal.com",
}


def _normalize_url(value: str) -> tuple[str, str, str, int | None]:
    value = value.strip()
    if not value:
        raise ValueError("Please enter a website address.")
    if len(value) > MAX_URL_LENGTH:
        raise ValueError("That website address is too long.")

    if "://" not in value:
        value = f"https://{value}"
    try:
        parts = urlsplit(value)
        host = parts.hostname
        port = parts.port
    except ValueError as error:
        raise ValueError("That website address does not look valid.") from error

    if parts.scheme.lower() not in {"http", "https"} or not parts.netloc or not host:
        raise ValueError("Please enter a valid website address beginning with http:// or https://.")
    if parts.username is not None or parts.password is not None:
        raise ValueError("For your safety, do not include a username or password in a website address.")

    try:
        normalized_host = host.rstrip(".").encode("idna").decode("ascii").lower()
    except UnicodeError as error:
        raise ValueError("That website address contains an invalid domain name.") from error
    if not normalized_host:
        raise ValueError("Please enter a valid website address.")

    try:
        host_address = ipaddress.ip_address(normalized_host)
    except ValueError:
        host_address = None
    normalized_netloc = (
        f"[{normalized_host}]"
        if isinstance(host_address, ipaddress.IPv6Address)
        else normalized_host
    )
    if port is not None:
        normalized_netloc = f"{normalized_host}:{port}"
    normalized = urlunsplit(
        (parts.scheme.lower(), normalized_netloc, parts.path or "/", parts.query, "")
    )
    return normalized, normalized_host, parts.scheme.lower(), port


def _check_reputation(url: str) -> dict:
    api_key = os.environ.get("GOOGLE_SAFE_BROWSING_API_KEY", "").strip()
    if not api_key:
        return {
            "status": "not_configured",
            "source": "Google Safe Browsing",
            "message": "A live reputation check was not run because no API key is configured.",
        }

    endpoint = f"{REPUTATION_ENDPOINT}?{urlencode({'key': api_key})}"
    body = {
        "client": {"clientId": "onestop-fraud-shield", "clientVersion": "1.0"},
        "threatInfo": {
            "threatTypes": [
                "MALWARE",
                "SOCIAL_ENGINEERING",
                "UNWANTED_SOFTWARE",
                "POTENTIALLY_HARMFUL_APPLICATION",
            ],
            "platformTypes": ["ANY_PLATFORM"],
            "threatEntryTypes": ["URL"],
            "threatEntries": [{"url": url}],
        },
    }
    request = Request(
        endpoint,
        data=json.dumps(body).encode("utf-8"),
        headers={"Content-Type": "application/json"},
        method="POST",
    )
    try:
        with urlopen(request, timeout=4) as response:
            result = json.loads(response.read().decode("utf-8"))
    except HTTPError as error:
        return {
            "status": "unavailable",
            "source": "Google Safe Browsing",
            "message": f"The reputation provider returned an error (HTTP {error.code}); no live result is available.",
        }
    except (URLError, TimeoutError, OSError, UnicodeDecodeError, json.JSONDecodeError):
        return {
            "status": "unavailable",
            "source": "Google Safe Browsing",
            "message": "The reputation provider could not be reached or returned an unreadable response; no live result is available.",
        }

    if not isinstance(result, dict):
        return {
            "status": "unavailable",
            "source": "Google Safe Browsing",
            "message": "The reputation provider returned an unexpected response; no live result is available.",
        }
    matches = result.get("matches", [])
    if not isinstance(matches, list):
        return {
            "status": "unavailable",
            "source": "Google Safe Browsing",
            "message": "The reputation provider returned an unexpected response; no live result is available.",
        }
    return {
        "status": "checked",
        "source": "Google Safe Browsing",
        "match_found": bool(matches),
        "message": (
            "The provider reported a known threat match."
            if matches
            else "The provider reported no known threat match. This does not prove the website is safe."
        ),
    }


def scan_url(value: str) -> dict:
    normalized_url, host, scheme, port = _normalize_url(value)
    findings: list[dict] = []
    risk_points = 0

    def add_finding(message: str, points: int) -> None:
        nonlocal risk_points
        findings.append({"message": message})
        risk_points += points

    try:
        address = ipaddress.ip_address(host)
    except ValueError:
        address = None

    is_local_name = host == "localhost" or host.endswith(
        (".localhost", ".local", ".internal")
    )
    if (address is not None and not address.is_global) or is_local_name:
        return {
            "url": normalized_url,
            "risk": "HIGH",
            "findings": [
                {"message": "This address points to a private or local network, not a public website."}
            ],
            "reputation": {
                "status": "not_checked",
                "message": "A reputation check was skipped for a private or local address.",
            },
            "advice": "Do not enter personal information or make a payment on this address.",
            "disclaimer": "This is an automated indicator check, not confirmation of fraud.",
        }

    if address is not None:
        add_finding("The website uses a numeric IP address instead of a familiar domain name.", 2)
    if host.startswith("xn--") or ".xn--" in host:
        add_finding("The domain uses special encoded characters that can imitate familiar letters.", 3)
    if host.count(".") >= 4:
        add_finding("The domain has many name sections, which can make its true owner harder to spot.", 2)
    if len(host) > 45:
        add_finding("The domain name is unusually long.", 1)
    if host.count("-") >= 2:
        add_finding("The domain contains several hyphens, which can be used to imitate familiar website names.", 1)
    if scheme == "http":
        add_finding("This address does not use HTTPS, so its connection is not protected in the usual way.", 1)
    if port is not None and port not in {80, 443}:
        add_finding("The address uses an unusual connection port.", 1)

    for brand, official_domain in KNOWN_BRANDS.items():
        brand_appears_in_host = re.search(
            rf"(?:^|[.-]){re.escape(brand)}(?:[.-]|$)", host
        )
        if brand_appears_in_host and not (
            host == official_domain or host.endswith(f".{official_domain}")
        ):
            add_finding(
                f"The domain includes “{brand}” but is not the usual {official_domain} domain. This may be an impersonation attempt.",
                3,
            )
            break

    reputation = _check_reputation(normalized_url)
    if reputation.get("status") == "checked" and reputation.get("match_found"):
        findings.append(
            {"message": "Google Safe Browsing reported a known threat match for this address."}
        )
        risk_points += 5

    risk = "HIGH" if risk_points >= 3 else "MEDIUM" if risk_points else "LOW"
    if not findings:
        findings.append(
            {"message": "No obvious warning signs were found in the address patterns checked."}
        )
    if risk == "HIGH":
        advice = "Do not open this site or enter personal details. If you expected this link, contact the organization using a number or address you already trust."
    elif risk == "MEDIUM":
        advice = "Be careful. Open the organization’s official app or type its known address yourself instead of following this link."
    else:
        advice = "No obvious warning signs were found, but that does not prove the website is safe. Never share passwords, one-time codes, or banking details from a link."

    return {
        "url": normalized_url,
        "risk": risk,
        "findings": findings,
        "reputation": reputation,
        "advice": advice,
        "disclaimer": "This check looks for warning signs; it cannot confirm that a website is genuine or fraudulent.",
    }
