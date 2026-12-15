import os
import unittest
from unittest.mock import MagicMock, patch

from fastapi.testclient import TestClient

import backend.main as contact_api


class ContactApiTests(unittest.TestCase):
    def setUp(self):
        contact_api._request_timestamps.clear()
        self.client = TestClient(contact_api.app)

    def test_health_check(self):
        response = self.client.get("/api/health")
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()["status"], "ok")

    def test_validation_empty_name(self):
        resp = self.client.post(
            "/api/contact",
            json={
                "fullName": "   ",
                "email": "visitor@example.com",
                "subject": "Hello",
                "message": "This is a valid message with enough length.",
            },
        )
        self.assertEqual(resp.status_code, 422)

    def test_validation_invalid_email(self):
        resp = self.client.post(
            "/api/contact",
            json={
                "fullName": "Test User",
                "email": "not-an-email",
                "subject": "Hello",
                "message": "This is a valid message with enough length.",
            },
        )
        self.assertEqual(resp.status_code, 422)

    def test_validation_empty_subject(self):
        resp = self.client.post(
            "/api/contact",
            json={
                "fullName": "Test User",
                "email": "visitor@example.com",
                "subject": "",
                "message": "This is a valid message with enough length.",
            },
        )
        self.assertEqual(resp.status_code, 422)

    def test_validation_empty_or_short_message(self):
        resp = self.client.post(
            "/api/contact",
            json={
                "fullName": "Test User",
                "email": "visitor@example.com",
                "subject": "Hello",
                "message": "short",
            },
        )
        self.assertEqual(resp.status_code, 422)

    @patch.dict(os.environ, {}, clear=True)
    def test_missing_credentials_returns_safe_503(self):
        resp = self.client.post(
            "/api/contact",
            json={
                "fullName": "Test User",
                "email": "visitor@example.com",
                "subject": "Opportunity",
                "message": "Testing missing credentials behavior safely.",
            },
        )
        self.assertEqual(resp.status_code, 503)
        self.assertEqual(
            resp.json()["detail"],
            "Unable to send your message right now. Please try again later.",
        )

    @patch.dict(
        os.environ,
        {
            "SMTP_HOST": "smtp.example.com",
            "SMTP_PORT": "587",
            "SMTP_USERNAME": "mailer@example.com",
            "SMTP_PASSWORD": "secret",
            "SENDER_EMAIL": "mailer@example.com",
            "RECEIVER_EMAIL": "snehilpriyam.in@gmail.com",
        },
        clear=True,
    )
    @patch("backend.main.smtplib.SMTP")
    def test_valid_submission_sends_smtp_email_with_reply_to_and_timestamp(self, mock_smtp):
        mock_server = MagicMock()
        mock_smtp.return_value.__enter__.return_value = mock_server

        resp = self.client.post(
            "/api/contact",
            json={
                "fullName": "Recruiter\r\nName",
                "email": "recruiter@company.com",
                "subject": "ML Role\nBcc: evil@attacker.com",
                "message": "Hello Snehil, we would love to connect regarding an AI/ML role.",
            },
        )
        self.assertEqual(resp.status_code, 200)
        self.assertTrue(resp.json()["ok"])
        self.assertEqual(
            resp.json()["message"],
            "Your message has been sent successfully! I'll get back to you soon.",
        )

        mock_server.starttls.assert_called_once()
        mock_server.login.assert_called_once_with("mailer@example.com", "secret")
        mock_server.send_message.assert_called_once()

        sent_msg = mock_server.send_message.call_args[0][0]
        self.assertEqual(sent_msg["To"], "snehilpriyam.in@gmail.com")
        self.assertEqual(sent_msg["Reply-To"], "recruiter@company.com")
        self.assertNotIn("\n", sent_msg["Subject"])
        self.assertIn("Submitted At:", sent_msg.get_content())
        self.assertIn("UTC", sent_msg.get_content())

    @patch.dict(
        os.environ,
        {
            "SMTP_HOST": "smtp.gmail.com",
            "SMTP_PORT": "",
            "SMTP_USERNAME": "snehilpriyam1970@gmail.com",
            "SMTP_PASSWORD": "test-app-password",
            "RECEIVER_EMAIL": "snehilpriyam.in@gmail.com",
            "SENDER_EMAIL": "",
        },
        clear=True,
    )
    @patch("backend.main.smtplib.SMTP")
    def test_gmail_smtp_uses_username_as_sender_fallback_and_starttls_587(self, mock_smtp):
        mock_server = MagicMock()
        mock_smtp.return_value.__enter__.return_value = mock_server

        resp = self.client.post(
            "/api/contact",
            json={
                "fullName": "Visitor Name",
                "email": "visitor@example.com",
                "subject": "Gmail SMTP Check",
                "message": "Verifying SENDER_EMAIL fallback and STARTTLS on port 587.",
            },
        )
        self.assertEqual(resp.status_code, 200)
        mock_smtp.assert_called_once_with("smtp.gmail.com", 587, timeout=15)
        mock_server.starttls.assert_called_once()
        mock_server.login.assert_called_once_with(
            "snehilpriyam1970@gmail.com", "test-app-password"
        )
        sent_msg = mock_server.send_message.call_args[0][0]
        self.assertEqual(sent_msg["From"], "snehilpriyam1970@gmail.com")
        self.assertEqual(sent_msg["To"], "snehilpriyam.in@gmail.com")
        self.assertEqual(sent_msg["Reply-To"], "visitor@example.com")

    @patch.dict(
        os.environ,
        {
            "RESEND_API_KEY": "re_test_key",
            "SENDER_EMAIL": "Portfolio <onboarding@resend.dev>",
            "RECEIVER_EMAIL": "snehilpriyam.in@gmail.com",
        },
        clear=True,
    )
    @patch("backend.main.urllib.request.urlopen")
    def test_valid_submission_via_resend(self, mock_urlopen):
        mock_resp = MagicMock()
        mock_resp.status = 200
        mock_urlopen.return_value.__enter__.return_value = mock_resp

        resp = self.client.post(
            "/api/contact",
            json={
                "fullName": "Jane Doe",
                "email": "jane@example.com",
                "subject": "Collaboration",
                "message": "Let us collaborate on a Python machine learning project.",
            },
        )
        self.assertEqual(resp.status_code, 200)
        self.assertTrue(resp.json()["ok"])
        mock_urlopen.assert_called_once()

    @patch.dict(
        os.environ,
        {
            "SMTP_HOST": "smtp.example.com",
            "SMTP_PORT": "587",
            "SMTP_USERNAME": "mailer@example.com",
            "SMTP_PASSWORD": "secret",
        },
        clear=True,
    )
    @patch("backend.main.smtplib.SMTP", side_effect=OSError("Connection refused"))
    def test_smtp_failure_hides_internal_error(self, _mock_smtp):
        resp = self.client.post(
            "/api/contact",
            json={
                "fullName": "Jane Doe",
                "email": "jane@example.com",
                "subject": "Collaboration",
                "message": "Testing internal error sanitization on SMTP failure.",
            },
        )
        self.assertEqual(resp.status_code, 502)
        self.assertEqual(
            resp.json()["detail"],
            "Unable to send your message right now. Please try again later.",
        )

    @patch.dict(
        os.environ,
        {
            "SMTP_HOST": "smtp.example.com",
            "SMTP_PORT": "587",
            "SMTP_USERNAME": "mailer@example.com",
            "SMTP_PASSWORD": "secret",
        },
        clear=True,
    )
    @patch("backend.main.smtplib.SMTP")
    def test_honeypot_blocks_spam_without_sending(self, mock_smtp):
        resp = self.client.post(
            "/api/contact",
            json={
                "fullName": "Spam Bot",
                "email": "bot@spam.example",
                "subject": "Buy now",
                "message": "Spam message that should never trigger SMTP send.",
                "website": "http://spam.example",
            },
        )
        self.assertEqual(resp.status_code, 200)
        mock_smtp.assert_not_called()

    @patch.dict(os.environ, {}, clear=True)
    def test_rate_limiting(self):
        payload = {
            "fullName": "Rate Tester",
            "email": "tester@example.com",
            "subject": "Rate check",
            "message": "Testing sliding window rate limit on contact endpoint.",
        }
        for _ in range(contact_api.RATE_LIMIT_MAX_REQUESTS):
            resp = self.client.post("/api/contact", json=payload)
            self.assertEqual(resp.status_code, 503)

        blocked = self.client.post("/api/contact", json=payload)
        self.assertEqual(blocked.status_code, 429)


if __name__ == "__main__":
    unittest.main()
