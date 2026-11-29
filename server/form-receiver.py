#!/usr/bin/env python3
"""Receives the website's HTML form posts (contact, waitlist, pharmacy partner, clinic early access).

Runs on the Hostinger VPS behind Caddy, which sends every POST on medmatepharmacy.com here. For each submission it:
  1. drops obvious spam (the hidden "company-website" field filled in, or too many posts from one address),
  2. appends it as one JSON line to $FORMS_DIR/<form-name>.jsonl (nothing is lost if email fails),
  3. emails it to $FORMS_TO through the recipient's mail server,
  4. sends the visitor on to the form's thank-you page (303 redirect).

Python standard library only. Settings come from the environment (see /etc/site-forms.env on the server):
  FORMS_TO      where submissions are emailed, e.g. ronipaul@medmatepharmacy.com
  FORMS_FROM    sender address, e.g. website@medmatepharmacy.com (its domain's SPF must allow this server)
  SMTP_HOST     mail server, e.g. smtp.office365.com (signed-in sending) or the recipient's MX host
  SMTP_PORT     587 when signing in (SMTP_USER set), else 25
  SMTP_USER     mailbox to sign in as, e.g. ronipaul@medmatepharmacy.com (then FORMS_FROM defaults to it)
  SMTP_PASS     that mailbox's password; keep it only in /etc/site-forms.env (root-only file)
  FORMS_DIR     where submissions are saved (default /var/lib/site-forms)
  PORT          local port Caddy proxies to (default 3005)
"""
import json
import os
import smtplib
import ssl
import threading
import time
from collections import defaultdict, deque
from email.message import EmailMessage
from email.utils import formatdate, make_msgid
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qs

FORMS_TO = os.environ.get("FORMS_TO", "")
FORMS_FROM = os.environ.get("FORMS_FROM", "website@medmatepharmacy.com")
SMTP_HOST = os.environ.get("SMTP_HOST", "")
SMTP_USER = os.environ.get("SMTP_USER", "")
SMTP_PASS = os.environ.get("SMTP_PASS", "")
SMTP_PORT = int(os.environ.get("SMTP_PORT", "587" if SMTP_USER else "25"))
if SMTP_USER:
    FORMS_FROM = os.environ.get("FORMS_FROM", SMTP_USER)
FORMS_DIR = os.environ.get("FORMS_DIR", "/var/lib/site-forms")
PORT = int(os.environ.get("PORT", "3005"))

KNOWN_FORMS = {"contact", "waitlist", "pharmacy-partner", "clinic-early-access"}
HONEYPOT = "company-website"
SKIP_FIELDS = {"form-name", HONEYPOT}
MAX_BODY = 32 * 1024
RATE_LIMIT = (8, 600)  # at most 8 posts per address in 10 minutes

_recent: dict[str, deque] = defaultdict(deque)
_lock = threading.Lock()


def log(msg: str) -> None:
    print(time.strftime("%Y-%m-%dT%H:%M:%S"), msg, flush=True)


def too_many(ip: str) -> bool:
    limit, window = RATE_LIMIT
    now = time.time()
    with _lock:
        q = _recent[ip]
        while q and now - q[0] > window:
            q.popleft()
        if len(q) >= limit:
            return True
        q.append(now)
        return False


def thanks_path(path: str) -> str:
    """Caddy may have rewritten /contact/thanks to /contact/thanks.html; send people to the clean URL."""
    path = path.split("?", 1)[0]
    for suffix in ("/index.html", ".html"):
        if path.endswith(suffix):
            path = path[: -len(suffix)] or "/"
    return path if path.startswith("/") and not path.startswith("//") else "/"


def save(form: str, record: dict) -> None:
    os.makedirs(FORMS_DIR, exist_ok=True)
    with open(os.path.join(FORMS_DIR, f"{form}.jsonl"), "a", encoding="utf-8") as f:
        f.write(json.dumps(record, ensure_ascii=False) + "\n")


def send_mail(form: str, record: dict) -> None:
    if not (FORMS_TO and SMTP_HOST):
        return
    fields = record["fields"]
    who = fields.get("name") or fields.get("pharmacy") or fields.get("clinic") or fields.get("phone") or fields.get("email") or "someone"
    msg = EmailMessage()
    msg["Subject"] = f"Website {form}: {who}"[:150]
    msg["From"] = f"MedMate website <{FORMS_FROM}>"
    msg["To"] = FORMS_TO
    msg["Date"] = formatdate(localtime=True)
    msg["Message-ID"] = make_msgid(domain=FORMS_FROM.split("@")[-1])
    if "@" in fields.get("email", ""):
        msg["Reply-To"] = fields["email"].strip()
    lines = [f"New '{form}' form on medmatepharmacy.com", ""]
    lines += [f"{k}: {v}" for k, v in fields.items()]
    lines += ["", f"Page: {record['page']}", f"Received: {record['time']}", f"From address: {record['ip']}"]
    msg.set_content("\n".join(lines))
    try:
        with smtplib.SMTP(SMTP_HOST, SMTP_PORT, timeout=30) as s:
            s.ehlo("srv2184069.hstgr.cloud")
            if s.has_extn("starttls"):
                s.starttls(context=ssl.create_default_context())
                s.ehlo("srv2184069.hstgr.cloud")
            if SMTP_USER:
                s.login(SMTP_USER, SMTP_PASS)
            s.send_message(msg)
        log(f"mailed {form} to {FORMS_TO}")
    except Exception as e:  # the submission is already saved; just record the failure
        log(f"mail failed for {form}: {e!r}")


class Handler(BaseHTTPRequestHandler):
    server_version = "site-forms"

    def log_message(self, *args):  # quiet default access log
        pass

    def redirect(self, to: str):
        self.send_response(303)
        self.send_header("Location", to)
        self.send_header("Content-Length", "0")
        self.end_headers()

    def do_GET(self):
        self.send_response(200 if self.path == "/health" else 404)
        self.send_header("Content-Length", "0")
        self.end_headers()

    def do_POST(self):
        target = thanks_path(self.headers.get("X-Original-URI") or self.path)
        length = int(self.headers.get("Content-Length") or 0)
        if length <= 0 or length > MAX_BODY:
            self.send_error(413 if length > MAX_BODY else 400)
            return
        raw = self.rfile.read(length).decode("utf-8", "replace")
        data = {k: v[0].strip()[:2000] for k, v in parse_qs(raw, keep_blank_values=True).items()}
        form = data.get("form-name", "")
        ip = (self.headers.get("X-Forwarded-For") or self.client_address[0]).split(",")[0].strip()
        if form not in KNOWN_FORMS:
            self.send_error(400, "Unknown form")
            return
        if data.get(HONEYPOT) or too_many(ip):
            log(f"dropped {form} from {ip} (spam check)")
            self.redirect(target)  # look normal to bots
            return
        record = {
            "time": time.strftime("%Y-%m-%d %H:%M:%S %z"),
            "form": form,
            "page": self.headers.get("Referer", ""),
            "ip": ip,
            "fields": {k: v for k, v in data.items() if k not in SKIP_FIELDS and v},
        }
        try:
            save(form, record)
        except Exception as e:
            log(f"save failed for {form}: {e!r}")
            self.send_error(500)
            return
        log(f"saved {form} from {ip}")
        threading.Thread(target=send_mail, args=(form, record), daemon=True).start()
        self.redirect(target)


if __name__ == "__main__":
    log(f"listening on 127.0.0.1:{PORT}, mailing to {FORMS_TO or '(no one)'} via {SMTP_HOST or '(no server)'}")
    ThreadingHTTPServer(("127.0.0.1", PORT), Handler).serve_forever()
