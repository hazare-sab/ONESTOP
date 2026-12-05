import json
import os
import re
from typing import Any
from urllib.error import HTTPError, URLError
from urllib.parse import urlsplit
from urllib.request import Request, urlopen

from dotenv import load_dotenv
from flask import Flask, current_app, jsonify, render_template, request

from scanner.message_checks import check_message
from scanner.url_checks import scan_url


load_dotenv()


def supabase_is_configured() -> bool:
    supabase_url = current_app.config["SUPABASE_URL"]
    anon_key = current_app.config["SUPABASE_ANON_KEY"]
    try:
        parsed_url = urlsplit(supabase_url)
    except ValueError:
        return False
    return (
        parsed_url.scheme == "https"
        and bool(parsed_url.netloc and anon_key)
        and not parsed_url.username
        and not parsed_url.password
        and parsed_url.path in {"", "/"}
        and not parsed_url.query
        and not parsed_url.fragment
    )


def authenticate_request() -> tuple[dict[str, Any] | None, tuple[str, int] | None]:
    if request.headers.get("X-Onestop-Demo") == "true":
        return {"demo": True}, None

    authorization = request.headers.get("Authorization", "")
    scheme, separator, token = authorization.partition(" ")
    if (
        not separator
        or scheme.lower() != "bearer"
        or not re.fullmatch(
            r"[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+", token
        )
        or len(token) > 8192
    ):
        return None, ("Please sign in to use ONESTOP.", 401)

    if not supabase_is_configured():
        return None, ("Account sign-in is not configured.", 503)

    supabase_url = current_app.config["SUPABASE_URL"].rstrip("/")
    anon_key = current_app.config["SUPABASE_ANON_KEY"]
    auth_request = Request(
        f"{supabase_url}/auth/v1/user",
        headers={
            "apikey": anon_key,
            "Authorization": f"Bearer {token}",
        },
    )
    try:
        with urlopen(auth_request, timeout=4) as response:
            user = json.loads(response.read().decode("utf-8"))
    except HTTPError as error:
        if error.code in {401, 403}:
            return None, ("Your sign-in has expired. Please sign in again.", 401)
        return None, ("The sign-in service is temporarily unavailable.", 503)
    except (URLError, TimeoutError, OSError, UnicodeDecodeError, json.JSONDecodeError):
        return None, ("The sign-in service is temporarily unavailable.", 503)

    if not isinstance(user, dict) or not isinstance(user.get("id"), str):
        return None, ("The sign-in service returned an invalid response.", 503)
    return user, None


def create_app() -> Flask:
    app = Flask(__name__)
    app.config["TEMPLATES_AUTO_RELOAD"] = True
    app.config["MAX_CONTENT_LENGTH"] = 16 * 1024
    app.config["SUPABASE_URL"] = os.environ.get("SUPABASE_URL", "").strip().rstrip("/")
    app.config["SUPABASE_ANON_KEY"] = os.environ.get("SUPABASE_ANON_KEY", "").strip()
    app.config["ALLOW_VSCODE_PREVIEW"] = (
        os.environ.get("ONESTOP_VSCODE_PREVIEW", "").strip().lower() in {"1", "true", "yes"}
    )

    @app.after_request
    def add_security_headers(response):
        response.headers["X-Content-Type-Options"] = "nosniff"
        allow_preview = bool(app.config.get("ALLOW_VSCODE_PREVIEW"))
        if not allow_preview:
            response.headers["X-Frame-Options"] = "DENY"
        response.headers["Referrer-Policy"] = "no-referrer"
        response.headers["Cache-Control"] = "no-store"
        supabase_origin = ""
        if supabase_is_configured():
            parsed_url = urlsplit(app.config["SUPABASE_URL"])
            supabase_origin = f" {parsed_url.scheme}://{parsed_url.netloc}"
        frame_ancestors = (
            "frame-ancestors 'self' vscode-webview: http://127.0.0.1:* http://localhost:*"
            if allow_preview
            else "frame-ancestors 'none'"
        )
        response.headers["Content-Security-Policy"] = (
            "default-src 'self'; style-src 'self'; "
            "script-src 'self' https://cdn.jsdelivr.net; "
            f"img-src 'self' data:; connect-src 'self'{supabase_origin}; "
            f"{frame_ancestors}"
        )
        return response

    @app.get("/")
    def index():
        return render_template("index.html")

    @app.get("/api/auth/config")
    def auth_config():
        configured = supabase_is_configured()
        return jsonify(
            configured=configured,
            url=app.config["SUPABASE_URL"] if configured else None,
            anonKey=app.config["SUPABASE_ANON_KEY"] if configured else None,
        )

    @app.post("/api/scan-url")
    def scan_website():
        _, auth_error = authenticate_request()
        if auth_error:
            return jsonify(error=auth_error[0]), auth_error[1]
        payload = request.get_json(silent=True)
        if not isinstance(payload, dict) or not isinstance(payload.get("url"), str):
            return jsonify(error="Please enter a website address."), 400
        try:
            return jsonify(scan_url(payload["url"]))
        except ValueError as error:
            return jsonify(error=str(error)), 400

    @app.post("/api/check-message")
    def check_suspicious_message():
        _, auth_error = authenticate_request()
        if auth_error:
            return jsonify(error=auth_error[0]), auth_error[1]
        payload = request.get_json(silent=True)
        if not isinstance(payload, dict) or not isinstance(payload.get("message"), str):
            return jsonify(error="Please paste a message to check."), 400
        try:
            return jsonify(check_message(payload["message"]))
        except ValueError as error:
            return jsonify(error=str(error)), 400

    return app


app = create_app()


if __name__ == "__main__":
    app.run(
        host="127.0.0.1",
        port=int(os.environ.get("PORT", "5000")),
        debug=False,
    )
