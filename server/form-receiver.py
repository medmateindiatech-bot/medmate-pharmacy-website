#!/usr/bin/env python3
"""Receives the website's HTML form posts (contact, waitlist, pharmacy partner, clinic early access).

Runs on the Hostinger VPS behind Caddy, which sends every POST on medmatepharmacy.com here. For each submission it:
  1. drops obvious spam (the hidden "company-website" field filled in, or too many posts from one address),
  2. appends it as one JSON line to $FORMS_DIR/<form-name>.jsonl (nothing is lost if email fails),
  3. sends instant alerts: a phone push with no personal details (ntfy) and/or an email with the details
     (Resend HTTPS API, or SMTP if configured),
  4. sends the visitor on to the form's thank-you page (303 redirect).

Python standard library only. Settings come from the environment (see /etc/site-forms.env on the server):
  FORMS_TO      where submissions are emailed, e.g. ronipaul@medmatepharmacy.com
  FORMS_FROM    sender address, e.g. website@medmatepharmacy.com (its domain's SPF must allow this server)
  SMTP_HOST     mail server, e.g. smtp.office365.com (signed-in sending) or the recipient's MX host
  SMTP_PORT     587 when signing in (SMTP_USER set), else 25
  SMTP_USER     mailbox to sign in as, e.g. ronipaul@medmatepharmacy.com (then FORMS_FROM defaults to it)
  SMTP_PASS     that mailbox's password; keep it only in /etc/site-forms.env (root-only file)
  ALERT_NTFY_URL  phone push alert, e.g. https://ntfy.sh/<long-random-topic>. Install the free ntfy app and
                subscribe to the same topic. The push says only which form arrived and the running count:
                never a name, number or message, so nothing personal leaves the server this way.
  RESEND_API_KEY  email alert with the submission details through Resend's HTTPS API (no SMTP sign-in, so the
                Microsoft 365 security defaults stay on). Needs medmatepharmacy.com verified in Resend.
  ALERT_FROM    sender for Resend alerts (default website@medmatepharmacy.com); recipient is FORMS_TO
  FORMS_DIR     where submissions are saved (default /var/lib/site-forms)
  PORT          local port Caddy proxies to (default 3005)
  ADMIN_USER / ADMIN_PASS_HASH   sign-in for the private sign-ups page at /admin/forms (set them with
                server/set-admin-password.py; only a PBKDF2 hash of the password is stored)

Private sign-ups page (GET, HTTP Basic sign-in, Caddy routes /admin/forms* here):
  /admin/forms                 counts and tables for every form, newest first
  /admin/forms/export.xlsx     Excel workbook, one sheet per form   (?form=waitlist for one form)
  /admin/forms/export.csv      one form as CSV for Excel            (?form=waitlist)
"""
import base64
import csv
import hashlib
import hmac
import html
import io
import json
import os
import re
import zipfile
import smtplib
import ssl
import threading
import time
import urllib.request
from collections import defaultdict, deque
from email.message import EmailMessage
from email.utils import formatdate, make_msgid
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qs, urlparse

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
ADMIN_USER = os.environ.get("ADMIN_USER", "")
ADMIN_PASS_HASH = os.environ.get("ADMIN_PASS_HASH", "")  # pbkdf2_sha256:<iterations>:<salt hex>:<hash hex>

KNOWN_FORMS = {"contact", "waitlist", "pharmacy-partner", "clinic-early-access"}
HONEYPOT = "company-website"
SKIP_FIELDS = {"form-name", HONEYPOT}
MAX_BODY = 32 * 1024
RATE_LIMIT = (8, 600)  # at most 8 posts per address in 10 minutes

FORM_TITLES = {"waitlist": "Waitlist", "pharmacy-partner": "Pharmacy partners", "clinic-early-access": "Clinic early access", "contact": "Contact"}
ALERT_NTFY_URL = os.environ.get("ALERT_NTFY_URL", "")
RESEND_API_KEY = os.environ.get("RESEND_API_KEY", "")
ALERT_FROM = os.environ.get("ALERT_FROM", "website@medmatepharmacy.com")
ADMIN_URL = "https://medmatepharmacy.com/admin/forms"
LEAD_FORMS = {"pharmacy-partner", "clinic-early-access", "contact"}  # people waiting for a reply: high priority
ADMIN_FAILS = (5, 900)  # at most 5 wrong passwords per address in 15 minutes

_recent: dict[str, deque] = defaultdict(deque)
_fails: dict[str, deque] = defaultdict(deque)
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


def count_saved(form: str) -> int:
    try:
        with open(os.path.join(FORMS_DIR, f"{form}.jsonl"), encoding="utf-8") as f:
            return sum(1 for line in f if line.strip())
    except OSError:
        return 0


def post_json(url: str, body: bytes, headers: dict) -> int:
    req = urllib.request.Request(url, data=body, headers={"User-Agent": "medmate-site-forms/1", **headers}, method="POST")
    with urllib.request.urlopen(req, timeout=20) as r:
        return r.status


def push_alert(form: str) -> None:
    """Phone push via ntfy. Form name and count only, never personal details."""
    if not ALERT_NTFY_URL:
        return
    title = FORM_TITLES.get(form, form)
    lead = form in LEAD_FORMS
    text = f"New entry: {title} (total {count_saved(form)}). " + ("Reply today. " if lead else "") + "Open the sign-ups page for details."
    try:
        post_json(ALERT_NTFY_URL, text.encode(), {"Title": f"MedMate website: {title}", "Tags": "briefcase" if lead else "tada",
                                                  "Priority": "high" if lead else "default", "Click": ADMIN_URL})
        log(f"pushed {form} alert")
    except Exception as e:
        log(f"push failed for {form}: {e!r}")


def resend_alert(form: str, record: dict) -> None:
    """Email with the submission details via Resend's HTTPS API."""
    if not (RESEND_API_KEY and FORMS_TO):
        return
    fields = record["fields"]
    who = fields.get("name") or fields.get("pharmacy") or fields.get("clinic") or fields.get("phone") or "someone"
    lines = [f"New '{FORM_TITLES.get(form, form)}' form on medmatepharmacy.com", ""]
    lines += [f"{k}: {v}" for k, v in fields.items()]
    lines += ["", f"Page: {record['page']}", f"Received: {record['time']}", f"All sign-ups: {ADMIN_URL}"]
    body = {"from": f"MedMate website <{ALERT_FROM}>", "to": [FORMS_TO], "subject": f"Website {form}: {who}"[:150], "text": "\n".join(lines)}
    if "@" in fields.get("email", ""):
        body["reply_to"] = fields["email"].strip()
    try:
        post_json("https://api.resend.com/emails", json.dumps(body).encode(), {"Authorization": f"Bearer {RESEND_API_KEY}", "Content-Type": "application/json"})
        log(f"emailed {form} alert via Resend")
    except Exception as e:
        log(f"Resend failed for {form}: {e!r}")


def alert(form: str, record: dict) -> None:
    push_alert(form)
    resend_alert(form, record)
    send_mail(form, record)


# ---------------------------------------------------------------- private sign-ups page

def check_password(user: str, password: str) -> bool:
    if not (ADMIN_USER and ADMIN_PASS_HASH) or not hmac.compare_digest(user, ADMIN_USER):
        return False
    try:
        algo, iters, salt, digest = ADMIN_PASS_HASH.split(":")
        assert algo == "pbkdf2_sha256"
        test = hashlib.pbkdf2_hmac("sha256", password.encode(), bytes.fromhex(salt), int(iters)).hex()
    except Exception:
        return False
    return hmac.compare_digest(test, digest)


def locked_out(ip: str, failed: bool = False) -> bool:
    limit, window = ADMIN_FAILS
    now = time.time()
    with _lock:
        q = _fails[ip]
        while q and now - q[0] > window:
            q.popleft()
        if failed:
            q.append(now)
        return len(q) >= limit


def load(form: str) -> list[dict]:
    """Every saved submission of one form, newest first."""
    path = os.path.join(FORMS_DIR, f"{form}.jsonl")
    rows = []
    try:
        with open(path, encoding="utf-8") as f:
            for line in f:
                try:
                    rows.append(json.loads(line))
                except ValueError:
                    continue
    except FileNotFoundError:
        pass
    rows.reverse()
    return rows


def table(rows: list[dict]) -> tuple[list[str], list[list[str]]]:
    """Columns: Received, then every field in the order it first appeared, then Page."""
    keys: list[str] = []
    for r in reversed(rows):  # oldest first, so the form's own field order wins
        for k in r.get("fields", {}):
            if k not in keys:
                keys.append(k)
    head = ["Received"] + [k.replace("-", " ").replace("_", " ").capitalize() for k in keys] + ["Page"]
    body = [[r.get("time", "")] + [str(r.get("fields", {}).get(k, "")) for k in keys] + [r.get("page", "")] for r in rows]
    return head, body


_BAD_XML = re.compile(r"[\x00-\x08\x0b\x0c\x0e-\x1f]")


def xlsx(sheets: list[tuple[str, list[str], list[list[str]]]]) -> bytes:
    """A real .xlsx (Office Open XML) workbook with plain-text cells, written with the standard library."""
    def cell_ref(c: int, r: int) -> str:
        name = ""
        c += 1
        while c:
            c, rem = divmod(c - 1, 26)
            name = chr(65 + rem) + name
        return f"{name}{r}"

    def sheet_xml(head, body):
        out = ['<?xml version="1.0" encoding="UTF-8" standalone="yes"?>',
               '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">',
               '<sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>',
               '<cols>' + "".join(f'<col min="{i+1}" max="{i+1}" width="{22 if i else 24}" customWidth="1"/>' for i in range(len(head))) + '</cols>',
               '<sheetData>']
        for r, row in enumerate([head] + body, start=1):
            style = ' s="1"' if r == 1 else ""
            cells = "".join(f'<c r="{cell_ref(c, r)}" t="inlineStr"{style}><is><t xml:space="preserve">{html.escape(_BAD_XML.sub("", v), quote=False)}</t></is></c>' for c, v in enumerate(row))
            out.append(f'<row r="{r}">{cells}</row>')
        out.append('</sheetData></worksheet>')
        return "".join(out)

    buf = io.BytesIO()
    with zipfile.ZipFile(buf, "w", zipfile.ZIP_DEFLATED) as z:
        n = len(sheets)
        z.writestr("[Content_Types].xml", '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>' + "".join(f'<Override PartName="/xl/worksheets/sheet{i+1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>' for i in range(n)) + '</Types>')
        z.writestr("_rels/.rels", '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>')
        z.writestr("xl/workbook.xml", '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>' + "".join(f'<sheet name="{html.escape(name[:31])}" sheetId="{i+1}" r:id="rId{i+1}"/>' for i, (name, _, _) in enumerate(sheets)) + '</sheets></workbook>')
        z.writestr("xl/_rels/workbook.xml.rels", '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' + "".join(f'<Relationship Id="rId{i+1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet{i+1}.xml"/>' for i in range(n)) + f'<Relationship Id="rId{n+1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>')
        z.writestr("xl/styles.xml", '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf/></cellStyleXfs><cellXfs count="2"><xf xfId="0"/><xf xfId="0" fontId="1" applyFont="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>')
        for i, (_, head, body) in enumerate(sheets):
            z.writestr(f"xl/worksheets/sheet{i+1}.xml", sheet_xml(head, body))
    return buf.getvalue()


def csv_bytes(head, body) -> bytes:
    def safe(v: str) -> str:  # stop Excel treating a submitted value as a formula
        return "'" + v if v[:1] in ("=", "+", "-", "@", "\t", "\r") else v
    out = io.StringIO()
    w = csv.writer(out)
    w.writerow(head)
    for row in body:
        w.writerow([safe(v) for v in row])
    return ("﻿" + out.getvalue()).encode("utf-8")  # BOM so Excel opens Indian names and ₹ correctly


ADMIN_CSS = """body{font:15px/1.5 system-ui,-apple-system,Segoe UI,sans-serif;margin:0;background:#f4f7f5;color:#14201a}
header{background:#1B3D29;color:#fff;padding:18px 24px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px}
header b{font-size:20px} header b span{color:#D9A648} main{padding:20px 24px;max-width:1400px;margin:auto}
.cards{display:flex;gap:12px;flex-wrap:wrap;margin-bottom:22px} .card{background:#fff;border:1px solid #dbe6df;border-radius:14px;padding:14px 18px;min-width:170px}
.card .n{font-size:28px;font-weight:700;color:#1B3D29} .card a{color:#2F7D52;font-weight:600;text-decoration:none}
a.btn{display:inline-block;background:#2F7D52;color:#fff;border-radius:10px;padding:9px 14px;font-weight:600;text-decoration:none;margin:2px 6px 2px 0}
a.btn.light{background:#fff;color:#1B3D29;border:1px solid #c9d8ce} h2{margin:28px 0 10px;font-size:19px}
.wrap{overflow:auto;background:#fff;border:1px solid #dbe6df;border-radius:14px} table{border-collapse:collapse;width:100%;font-size:14px}
th,td{padding:9px 12px;border-bottom:1px solid #edf2ee;text-align:left;vertical-align:top;white-space:nowrap} th{background:#eef5f0;position:sticky;top:0}
td.msg{white-space:normal;min-width:260px} .muted{color:#5d6b63;font-size:13px}"""


def admin_page() -> bytes:
    forms = [f for f in FORM_TITLES if f in KNOWN_FORMS]
    data = {f: load(f) for f in forms}
    cards = "".join(f'<div class="card"><div class="muted">{FORM_TITLES[f]}</div><div class="n">{len(data[f])}</div><a href="#{f}">View</a></div>' for f in forms)
    parts = []
    for f in forms:
        head, body = table(data[f])
        btns = f'<a class="btn" href="/admin/forms/export.xlsx?form={f}">Download Excel</a><a class="btn light" href="/admin/forms/export.csv?form={f}">CSV</a>'
        if not body:
            parts.append(f'<h2 id="{f}">{FORM_TITLES[f]} (0)</h2><p class="muted">No submissions yet.</p>')
            continue
        th = "".join(f"<th>{html.escape(h)}</th>" for h in head)
        trs = "".join("<tr>" + "".join(f'<td{" class=msg" if len(v) > 60 else ""}>{html.escape(v)}</td>' for v in row) + "</tr>" for row in body[:500])
        more = f'<p class="muted">Showing the newest 500 of {len(body)}. The Excel file has all of them.</p>' if len(body) > 500 else ""
        parts.append(f'<h2 id="{f}">{FORM_TITLES[f]} ({len(body)})</h2>{btns}<div class="wrap" style="margin-top:10px"><table><thead><tr>{th}</tr></thead><tbody>{trs}</tbody></table></div>{more}')
    page = f"""<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow"><title>Sign-ups · MedMate Pharmacy</title><style>{ADMIN_CSS}</style></head><body>
<header><b>Med<span>Mate</span> · Sign-ups</b><span><a class="btn" href="/admin/forms/export.xlsx">Download all (Excel)</a></span></header>
<main><div class="cards">{cards}</div>{''.join(parts)}<p class="muted" style="margin-top:28px">Times are server time (IST). Private page: do not share this link or the password.</p></main></body></html>"""
    return page.encode("utf-8")


class Handler(BaseHTTPRequestHandler):
    server_version = "site-forms"

    def log_message(self, *args):  # quiet default access log
        pass

    def redirect(self, to: str):
        self.send_response(303)
        self.send_header("Location", to)
        self.send_header("Content-Length", "0")
        self.end_headers()

    def send_body(self, code: int, body: bytes, ctype: str, extra=None):
        self.send_response(code)
        self.send_header("Content-Type", ctype)
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Robots-Tag", "noindex, nofollow")
        self.send_header("X-Frame-Options", "DENY")
        self.send_header("Referrer-Policy", "no-referrer")
        self.send_header("Content-Security-Policy", "default-src 'none'; style-src 'unsafe-inline'; form-action 'none'; frame-ancestors 'none'")
        for k, v in (extra or {}).items():
            self.send_header(k, v)
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        url = urlparse(self.path)
        if url.path == "/health":
            self.send_response(200)
            self.send_header("Content-Length", "0")
            self.end_headers()
            return
        if not url.path.startswith("/admin/forms"):
            self.send_response(404)
            self.send_header("Content-Length", "0")
            self.end_headers()
            return
        ip = (self.headers.get("X-Forwarded-For") or self.client_address[0]).split(",")[0].strip()
        if not (ADMIN_USER and ADMIN_PASS_HASH):
            self.send_body(503, b"The sign-ups page is not set up yet: run server/set-admin-password.py on the server.", "text/plain; charset=utf-8")
            return
        if locked_out(ip):
            self.send_body(429, b"Too many wrong passwords. Try again in 15 minutes.", "text/plain; charset=utf-8")
            return
        auth = self.headers.get("Authorization", "")
        ok = False
        if auth.startswith("Basic "):
            try:
                user, _, pw = base64.b64decode(auth[6:]).decode("utf-8").partition(":")
                ok = check_password(user, pw)
            except Exception:
                ok = False
            if not ok:
                locked_out(ip, failed=True)
                log(f"admin sign-in failed from {ip}")
        if not ok:
            self.send_body(401, b"Sign in to see the sign-ups.", "text/plain; charset=utf-8", {"WWW-Authenticate": 'Basic realm="MedMate sign-ups", charset="UTF-8"'})
            return
        form = parse_qs(url.query).get("form", [""])[0]
        stamp = time.strftime("%Y-%m-%d")
        if url.path in ("/admin/forms", "/admin/forms/"):
            self.send_body(200, admin_page(), "text/html; charset=utf-8")
        elif url.path == "/admin/forms/export.xlsx":
            forms = [form] if form in KNOWN_FORMS else [f for f in FORM_TITLES if f in KNOWN_FORMS]
            sheets = [(FORM_TITLES[f], *table(load(f))) for f in forms]
            name = f"medmate-{form or 'all-forms'}-{stamp}.xlsx"
            self.send_body(200, xlsx(sheets), "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", {"Content-Disposition": f'attachment; filename="{name}"'})
            log(f"admin export {form or 'all'} to {ip}")
        elif url.path == "/admin/forms/export.csv" and form in KNOWN_FORMS:
            self.send_body(200, csv_bytes(*table(load(form))), "text/csv; charset=utf-8", {"Content-Disposition": f'attachment; filename="medmate-{form}-{stamp}.csv"'})
            log(f"admin export {form} csv to {ip}")
        else:
            self.send_body(404, b"Not found", "text/plain; charset=utf-8")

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
        threading.Thread(target=alert, args=(form, record), daemon=True).start()
        self.redirect(target)


if __name__ == "__main__":
    channels = [c for c, on in (("ntfy push", ALERT_NTFY_URL), ("Resend email", RESEND_API_KEY and FORMS_TO), ("SMTP email", FORMS_TO and SMTP_HOST)) if on]
    log(f"listening on 127.0.0.1:{PORT}; alerts: {', '.join(channels) or 'none (saved only)'}")
    ThreadingHTTPServer(("127.0.0.1", PORT), Handler).serve_forever()
