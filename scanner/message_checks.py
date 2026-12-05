import re


MAX_MESSAGE_LENGTH = 5000

PATTERNS = (
    (
        "Urgent or threatening language",
        re.compile(
            r"\b(urgent|immediately|act now|within \d+ (?:minutes?|hours?)|"
            r"suspended|blocked|final warning|account will be closed)\b",
            re.IGNORECASE,
        ),
    ),
    (
        "Request for money or payment",
        re.compile(
            r"\b(send|transfer|pay|payment|gift card|wire|fee|deposit|refund)\b",
            re.IGNORECASE,
        ),
    ),
    (
        "Request for sensitive information",
        re.compile(
            r"\b(password|passcode|one[- ]time code|otp|pin|bank details|"
            r"card number|cvv|social security|verification code)\b",
            re.IGNORECASE,
        ),
    ),
    (
        "Possible impersonation",
        re.compile(
            r"\b(bank|police|government|tax|delivery|courier|support team|"
            r"customer service|your account)\b",
            re.IGNORECASE,
        ),
    ),
)

URL_PATTERN = re.compile(r"(?:https?://|www\.)[^\s<>]+", re.IGNORECASE)


def check_message(value: str) -> dict:
    message = value.strip()
    if not message:
        raise ValueError("Please paste a message to check.")
    if len(message) > MAX_MESSAGE_LENGTH:
        raise ValueError("That message is too long. Please check a message under 5,000 characters.")

    indicators = [
        {"message": label}
        for label, pattern in PATTERNS
        if pattern.search(message)
    ]
    links = URL_PATTERN.findall(message)
    if links:
        indicators.append(
            {
                "message": "The message contains a link. This tool has not opened or verified that link."
            }
        )

    risk_points = len(indicators)
    sensitive_or_payment = any(
        item["message"] in {"Request for money or payment", "Request for sensitive information"}
        for item in indicators
    )
    if risk_points >= 3 or (sensitive_or_payment and risk_points >= 2):
        risk = "HIGH"
    elif risk_points:
        risk = "MEDIUM"
    else:
        risk = "LOW"
        indicators.append(
            {"message": "No common scam warning phrases were found. This does not prove the message is genuine."}
        )

    if risk == "HIGH":
        advice = "Do not reply, pay, or share codes or passwords. Contact the person or organization through a number or app you already trust."
    elif risk == "MEDIUM":
        advice = "Pause before responding. Do not use links or phone numbers in the message; check with the organization through its official app or website."
    else:
        advice = "Stay cautious. A message can still be a scam even when it uses familiar wording. Never share passwords or one-time codes."

    return {
        "risk": risk,
        "findings": indicators,
        "link_count": len(links),
        "advice": advice,
        "disclaimer": "This is a simple pattern check, not an AI verdict or confirmation that a message is genuine or fraudulent.",
    }
