"""Rewrite a WordPress static export's absolute URLs to work under GitHub Pages /feda/."""
import re
import sys
from pathlib import Path

ROOT = Path(sys.argv[1])
BASE = "/feda"
ABS = "https://federated-research.github.io/feda"
OLD_HOSTS = ["https://federated-analytics.ac.uk", "https://co-connect.ac.uk"]
MISSING_PDF = "https://co-connect.ac.uk/wp-content/uploads/CO-CONNECT-Implementation-Guide-Web-3-Oct-2022.pdf"
PREVIEW_RE = re.compile(r"https://co-connect\.ac\.uk/\?p=2523&amp;elementor-preview=2523&amp;ver=\d+#https://co-connect\.ac\.uk/docs/")
TEXT_EXT = {".html", ".css", ".js", ".xml", ".json", ".txt", ".svg"}

# Places that need fully-qualified URLs.
ABS_BLOCKS = [
    re.compile(r'<script[^>]*type="application/ld\+json"[^>]*>.*?</script>', re.S),
    re.compile(r'<link[^>]*rel="(?:canonical|shortlink)"[^>]*>'),
    re.compile(r'<meta[^>]*(?:property|name)="(?:og:[^"]*|twitter:[^"]*)"[^>]*>'),
]


def swap(text: str, new: str) -> str:
    text = text.replace(MISSING_PDF, "\0PDF\0")  # leave the missing PDF pointing at its original host
    for host in OLD_HOSTS:
        text = text.replace(host, new)
        text = text.replace(host.replace("/", "\\/"), new.replace("/", "\\/"))
    return text.replace("\0PDF\0", MISSING_PDF)


def rewrite(text: str) -> str:
    text = PREVIEW_RE.sub("https://co-connect.ac.uk/docs/", text)
    for pat in ABS_BLOCKS:
        text = pat.sub(lambda m: swap(m.group(0), ABS), text)
    return swap(text, BASE)


changed = 0
for f in ROOT.rglob("*"):
    if not f.is_file() or f.suffix.lower() not in TEXT_EXT:
        continue
    if any(p in (".git", ".venv", ".idea") for p in f.relative_to(ROOT).parts):
        continue
    src = f.read_text(encoding="utf-8", errors="surrogateescape")
    out = rewrite(src)
    if out != src:
        f.write_text(out, encoding="utf-8", errors="surrogateescape")
        changed += 1
print(f"rewrote {changed} files")
