"""Tell Bing and other IndexNow search engines (indexnow.org) about every page in the live sitemap.
ChatGPT search and Copilot draw on Bing's index, so new or changed pages are picked up sooner.
Run after a deploy that adds or changes pages:  python3 scripts/indexnow.py
The key file public/1ccfe8dd6b41e6d7e86f18f97a8e3037.txt must stay on the site."""
import json, re, urllib.request

KEY = "1ccfe8dd6b41e6d7e86f18f97a8e3037"
HOST = "medmatepharmacy.com"
sitemap = urllib.request.urlopen(f"https://{HOST}/sitemap.xml", timeout=30).read().decode()
urls = re.findall(r"<loc>(.*?)</loc>", sitemap)
body = json.dumps({"host": HOST, "key": KEY, "keyLocation": f"https://{HOST}/{KEY}.txt", "urlList": urls[:10000]}).encode()
# Bing shares IndexNow submissions with the other participating engines.
req = urllib.request.Request("https://www.bing.com/indexnow", data=body, headers={"Content-Type": "application/json; charset=utf-8", "User-Agent": "medmatepharmacy-indexnow/1.0"})
with urllib.request.urlopen(req, timeout=30) as r:
    print(f"IndexNow: submitted {len(urls)} URLs, HTTP {r.status}")
