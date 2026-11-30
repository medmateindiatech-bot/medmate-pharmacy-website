#!/usr/bin/env python3
"""Sets the sign-in for the private sign-ups page (medmatepharmacy.com/admin/forms).

Run on the server as root:  sudo python3 /srv/sites/medmate-pharmacy/current/server/set-admin-password.py
It asks for a username and a password (typed by you, never shown or stored in plain text), writes a PBKDF2 hash of the
password to /etc/site-forms.env as ADMIN_USER / ADMIN_PASS_HASH, and restarts the form service so it takes effect.
"""
import getpass
import hashlib
import os
import secrets
import subprocess
import sys

ENV = "/etc/site-forms.env"
ITERATIONS = 600_000

if os.geteuid() != 0:
    sys.exit("Run this with sudo (it edits /etc/site-forms.env).")

user = input("Username for the sign-ups page [roni]: ").strip() or "roni"
while True:
    pw = getpass.getpass("New password (at least 12 characters): ")
    if len(pw) < 12:
        print("Too short, try again.")
        continue
    if getpass.getpass("Type it again: ") != pw:
        print("They did not match, try again.")
        continue
    break

salt = secrets.token_bytes(16)
digest = hashlib.pbkdf2_hmac("sha256", pw.encode(), salt, ITERATIONS).hex()
line_hash = f"ADMIN_PASS_HASH=pbkdf2_sha256:{ITERATIONS}:{salt.hex()}:{digest}"

lines = []
if os.path.exists(ENV):
    with open(ENV) as f:
        lines = [l.rstrip("\n") for l in f if not l.startswith(("ADMIN_USER=", "ADMIN_PASS_HASH="))]
lines += [f"ADMIN_USER={user}", line_hash]
with open(ENV, "w") as f:
    f.write("\n".join(lines) + "\n")
os.chmod(ENV, 0o600)

subprocess.run(["systemctl", "restart", "site-forms"], check=False)
print(f"Done. Open https://medmatepharmacy.com/admin/forms and sign in as '{user}'.")
