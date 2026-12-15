from collections import defaultdict, deque
from datetime import datetime, timezone
from email.message import EmailMessage
import json
import logging
import os
from pathlib import Path
import re
import smtplib
import threading
import time
import urllib.error
import urllib.request

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr, Field, field_validator

# Load .env from project root and backend directory if present
ROOT_DIR = Path(__file__).resolve().parent.parent
load_dotenv(ROOT_DIR / ".env")
load_dotenv(Path(__file__).resolve().parent / ".env")

logger = logging.getLogger("portfolio.contact")
logging.basicConfig(level=logging.INFO)

app = FastAPI(title="Snehil Priyam Portfolio Contact API")

DEFAULT_ORIGINS = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://localhost:4173",
    "http://127.0.0.1:4173",
]
extra_origins = [
    origin.strip()
    for origin in os.getenv("CORS_ALLOWED_ORIGINS", "").split(",")
    if origin.strip()
]
allowed_origins = list(dict.fromkeys([*DEFAULT_ORIGINS, *extra_origins]))

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Content-Type", "Accept"],
)

# Simple thread-safe sliding-window rate limiter per client IP
RATE_LIMIT_MAX_REQUESTS = int(os.getenv("RATE_LIMIT_MAX_REQUESTS", "5"))
RATE_LIMIT_WINDOW_SECONDS = int(os.getenv("RATE_LIMIT_WINDOW_SECONDS", "60"))
_rate_limit_lock = threading.Lock()
_request_timestamps: dict[str, deque[float]] = defaultdict(deque)

HEADER_CONTROL_CHARS = re.compile(r"[\r\n\x00]+")


def _sanitize_single_line(value: str) -> str:
    return HEADER_CONTROL_CHARS.sub(" ", value).strip()


def _check_rate_limit(client_ip: str) -> None:
    now = time.monotonic()
    cutoff = now - RATE_LIMIT_WINDOW_SECONDS
    with _rate_limit_lock:
        timestamps = _request_timestamps[client_ip]
        while timestamps and timestamps[0] < cutoff:
            timestamps.popleft()
        if len(timestamps) >= RATE_LIMIT_MAX_REQUESTS:
            raise HTTPException(
                status_code=429,
                detail="Unable to send your message right now. Please try again later.",
            )
        timestamps.append(now)


class ContactRequest(BaseModel):
    fullName: str = Field(..., min_length=1, max_length=120)
    email: EmailStr
    subject: str = Field(..., min_length=1, max_length=200)
    message: str = Field(..., min_length=10, max_length=5000)
    website: str = Field(default="", max_length=200)

    @field_validator("fullName", "subject")
    @classmethod
    def sanitize_header_fields(cls, value: str) -> str:
        cleaned = _sanitize_single_line(value)
        if not cleaned:
            raise ValueError("Field cannot be empty.")
        return cleaned

    @field_validator("message")
    @classmethod
    def sanitize_message(cls, value: str) -> str:
        cleaned = value.replace("\x00", "").strip()
        if len(cleaned) < 10:
            raise ValueError("Message must be at least 10 characters.")
        return cleaned


def _format_email_body(payload: ContactRequest, submitted_at: str) -> str:
    return (
        f"New contact form submission from Snehil Priyam Portfolio\n"
        f"{'-' * 56}\n"
        f"Sender Name:     {payload.fullName}\n"
        f"Sender Email:    {payload.email}\n"
        f"Subject:         {payload.subject}\n"
        f"Submitted At:    {submitted_at}\n"
        f"{'-' * 56}\n\n"
        f"Message:\n{payload.message}\n"
    )


def _send_via_resend(
    api_key: str,
    sender_email: str,
    receiver_email: str,
    payload: ContactRequest,
    submitted_at: str,
) -> None:
    body = json.dumps(
        {
            "from": sender_email,
            "to": [receiver_email],
            "reply_to": str(payload.email),
            "subject": f"[Portfolio] {payload.subject}",
            "text": _format_email_body(payload, submitted_at),
        }
    ).encode("utf-8")

    req = urllib.request.Request(
        "https://api.resend.com/emails",
        data=body,
        method="POST",
        headers={
            "Authorization": f"Bearer {api_key}",
            "Content-Type": "application/json",
            "User-Agent": "snehil-portfolio-api/1.0",
        },
    )
    with urllib.request.urlopen(req, timeout=15) as resp:
        if resp.status < 200 or resp.status >= 300:
            raise RuntimeError(f"Resend returned status {resp.status}")


def _send_via_smtp(
    smtp_host: str,
    smtp_port: int,
    smtp_username: str,
    smtp_password: str,
    sender_email: str,
    receiver_email: str,
    payload: ContactRequest,
    submitted_at: str,
) -> None:
    msg = EmailMessage()
    msg["Subject"] = f"[Portfolio] {payload.subject}"
    msg["From"] = sender_email
    msg["To"] = receiver_email
    msg["Reply-To"] = str(payload.email)
    msg.set_content(_format_email_body(payload, submitted_at))

    if smtp_port == 465:
        with smtplib.SMTP_SSL(smtp_host, smtp_port, timeout=15) as server:
            server.login(smtp_username, smtp_password)
            server.send_message(msg)
    else:
        with smtplib.SMTP(smtp_host, smtp_port, timeout=15) as server:
            server.ehlo()
            server.starttls()
            server.ehlo()
            server.login(smtp_username, smtp_password)
            server.send_message(msg)


@app.get("/health")
@app.get("/api/health")
def health_check():
    resend_ready = bool(os.getenv("RESEND_API_KEY", "").strip())
    smtp_host = os.getenv("SMTP_HOST", "").strip()
    smtp_user = (
        os.getenv("SMTP_USERNAME") or os.getenv("SMTP_USER") or ""
    ).strip()
    smtp_pass = os.getenv("SMTP_PASSWORD", "").strip()
    smtp_ready = bool(smtp_host and smtp_user and smtp_pass)
    return {
        "status": "ok",
        "emailProviderConfigured": resend_ready or smtp_ready,
    }


@app.post("/api/contact")
def send_contact_email(payload: ContactRequest, request: Request):
    # Honeypot spam check: silently accept without delivering email
    if payload.website.strip():
        logger.info("Honeypot triggered; ignoring spam submission.")
        return {
            "ok": True,
            "message": "Your message has been sent successfully! I'll get back to you soon.",
        }

    client_ip = request.client.host if request.client else "unknown"
    _check_rate_limit(client_ip)

    submitted_at = datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M:%S UTC")

    resend_api_key = os.getenv("RESEND_API_KEY", "").strip()
    smtp_host = os.getenv("SMTP_HOST", "").strip()
    smtp_port_raw = os.getenv("SMTP_PORT", "").strip()
    smtp_port = int(smtp_port_raw) if smtp_port_raw else 587
    smtp_username = (
        os.getenv("SMTP_USERNAME") or os.getenv("SMTP_USER") or ""
    ).strip()
    smtp_password = os.getenv("SMTP_PASSWORD", "").strip()

    receiver_email = (
        (os.getenv("RECEIVER_EMAIL") or "").strip()
        or (os.getenv("CONTACT_RECIPIENT_EMAIL") or "").strip()
        or "snehilpriyam.in@gmail.com"
    )
    sender_email = (
        (os.getenv("SENDER_EMAIL") or "").strip()
        or smtp_username
        or "Portfolio Contact <onboarding@resend.dev>"
    )

    if resend_api_key:
        try:
            _send_via_resend(
                api_key=resend_api_key,
                sender_email=sender_email,
                receiver_email=receiver_email,
                payload=payload,
                submitted_at=submitted_at,
            )
            return {
                "ok": True,
                "message": "Your message has been sent successfully! I'll get back to you soon.",
            }
        except (urllib.error.URLError, Exception):
            logger.exception("Resend delivery failed.")
            raise HTTPException(
                status_code=502,
                detail="Unable to send your message right now. Please try again later.",
            )

    if smtp_host and smtp_username and smtp_password:
        try:
            _send_via_smtp(
                smtp_host=smtp_host,
                smtp_port=smtp_port,
                smtp_username=smtp_username,
                smtp_password=smtp_password,
                sender_email=sender_email,
                receiver_email=receiver_email,
                payload=payload,
                submitted_at=submitted_at,
            )
            return {
                "ok": True,
                "message": "Your message has been sent successfully! I'll get back to you soon.",
            }
        except Exception:
            logger.exception("SMTP delivery failed.")
            raise HTTPException(
                status_code=502,
                detail="Unable to send your message right now. Please try again later.",
            )

    logger.warning("Contact form submission rejected: no email provider credentials configured.")
    raise HTTPException(
        status_code=503,
        detail="Unable to send your message right now. Please try again later.",
    )
