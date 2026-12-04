"""Read a receipt photo with the Gemini API and return structured fields.

Uses the Gemini Interactions API over plain HTTP (requests is already a
dependency). Configure with environment variables (put them in .env):

    GEMINI_API_KEY   free key from https://aistudio.google.com/apikey
    GEMINI_MODEL     optional, defaults to gemini-3.5-flash-lite
"""
import base64
import json
import os
from datetime import date, datetime
from decimal import Decimal, InvalidOperation

import requests
from dotenv import load_dotenv

load_dotenv()

GEMINI_URL = "https://generativelanguage.googleapis.com/v1beta/interactions"
DEFAULT_MODEL = "gemini-3.5-flash-lite"

ALLOWED_MIME_TYPES = {"image/jpeg", "image/png", "image/webp"}
MAX_IMAGE_BYTES = 5 * 1024 * 1024  # 5 MB


class ReceiptScanError(Exception):
    """The receipt could not be scanned. `status` is a suggested HTTP status."""

    def __init__(self, message, status=502):
        super().__init__(message)
        self.status = status


RECEIPT_SCHEMA = {
    "type": "object",
    "properties": {
        "is_receipt": {"type": "boolean"},
        "total_amount": {"type": ["number", "null"]},
        "date": {"type": ["string", "null"]},
        "merchant": {"type": ["string", "null"]},
        "category": {"type": ["string", "null"]},
    },
    "required": ["is_receipt", "total_amount", "date", "merchant", "category"],
}


def _build_prompt(category_names):
    names = ", ".join(category_names) if category_names else "none"
    return (
        "You read photos of receipts and invoices (Arabic or English). "
        "Return JSON only. is_receipt: false if the image is not a receipt. "
        "total_amount: the final total paid as a plain number (no currency "
        "symbol, use a dot for decimals), or null if unreadable. "
        "date: the receipt date as YYYY-MM-DD, or null if not visible. "
        "merchant: the shop name, or null. "
        f"category: pick exactly one name from this list: [{names}], "
        "or null if none fits. Never invent values you cannot see."
    )


def _extract_text(payload):
    for step in payload.get("steps", []):
        if step.get("type") == "model_output":
            for part in step.get("content", []):
                if part.get("type") == "text" and part.get("text"):
                    return part["text"]
    raise ReceiptScanError("Gemini returned no text.")


def clean_result(raw, category_names):
    """Turn the model's JSON into safe values for the transaction form."""
    if not raw.get("is_receipt"):
        raise ReceiptScanError("This image does not look like a receipt.", status=422)

    amount = None
    try:
        value = Decimal(str(raw.get("total_amount")))
        if value > 0:
            amount = str(value.quantize(Decimal("0.01")))
    except (InvalidOperation, TypeError):
        pass

    receipt_date = None
    try:
        parsed = datetime.strptime(str(raw.get("date")), "%Y-%m-%d").date()
        if parsed <= date.today():
            receipt_date = parsed.isoformat()
    except ValueError:
        pass

    category = raw.get("category")
    if category not in category_names:
        category = None

    merchant = (raw.get("merchant") or "").strip()[:150] or None
    return {
        "amount": amount,
        "date": receipt_date,
        "merchant": merchant,
        "category": category,
    }


def scan_receipt(image_bytes, mime_type, category_names):
    api_key = os.getenv("GEMINI_API_KEY")
    if not api_key:
        raise ReceiptScanError("Receipt scanning is not configured.", status=503)
    if mime_type not in ALLOWED_MIME_TYPES:
        raise ReceiptScanError("Use a JPG, PNG or WEBP image.", status=400)
    if len(image_bytes) > MAX_IMAGE_BYTES:
        raise ReceiptScanError("Image is larger than 5 MB.", status=400)

    body = {
        "model": os.getenv("GEMINI_MODEL", DEFAULT_MODEL),
        "input": [
            {"type": "text", "text": _build_prompt(category_names)},
            {
                "type": "image",
                "data": base64.b64encode(image_bytes).decode("ascii"),
                "mime_type": mime_type,
            },
        ],
        "response_format": {
            "type": "text",
            "mime_type": "application/json",
            "schema": RECEIPT_SCHEMA,
        },
    }

    try:
        response = requests.post(
            GEMINI_URL,
            headers={"x-goog-api-key": api_key, "Content-Type": "application/json"},
            json=body,
            timeout=60,
        )
    except requests.RequestException:
        raise ReceiptScanError("Could not reach the scanning service.")

    if response.status_code == 429:
        raise ReceiptScanError("Scan limit reached, try again in a minute.", status=429)
    if not response.ok:
        raise ReceiptScanError("The scanning service returned an error.")

    try:
        raw = json.loads(_extract_text(response.json()))
    except (ValueError, TypeError):
        raise ReceiptScanError("Could not read the scanning result.")

    return clean_result(raw, category_names)
