#!/usr/bin/env python3
# Apply the WATCH TYCOON watch photo update in the repository root.
# Run: python apply_watch_photo_update.py
from pathlib import Path
import re, shutil

ROOT = Path(__file__).resolve().parent
WWW = ROOT / "www"
INDEX = WWW / "index.html"
PREMIUM = WWW / "premium-case-update.js"
SW = WWW / "sw.js"
IMAGE_DIR = WWW / "watch-images"

for i in range(1, 101):
    p = IMAGE_DIR / f"standard-{i:03d}.webp"
    if not p.is_file():
        raise SystemExit(f"Missing image: {p}")
for i in range(1, 21):
    p = IMAGE_DIR / f"premium-gold-{i:02d}.png"
    if not p.is_file():
        raise SystemExit(f"Missing image: {p}")

index = INDEX.read_text(encoding="utf-8")
pattern = r"const WATCH_IMAGES\s*=\s*\[.*?\]\s*;"
paths = [f'"./watch-images/standard-{i:03d}.webp"' for i in range(1, 101)]
replacement = "const WATCH_IMAGES=[\n  " + ",\n  ".join(paths) + "\n];"
index_new, count = re.subn(pattern, lambda _: replacement, index, count=1, flags=re.S)
if count != 1:
    raise SystemExit("Could not find the WATCH_IMAGES array in www/index.html; no files changed.")

# Add responsive photo styling once, in the document head.
css = '''\n<style id="wt-watch-photo-update">\n.watch-photo{display:block;width:calc(100% + 18px);aspect-ratio:1/1;height:auto;object-fit:contain;object-position:center;background:radial-gradient(circle at 50% 38%,#26364b,#080d16 76%);border:2px solid #d8b86f;border-radius:12px;padding:5px;box-shadow:0 6px 16px #0008,inset 0 0 0 1px #fff2;margin:-9px -9px 8px;}\n.watch.premium-watch{border-color:#e8c15d;background:linear-gradient(145deg,#2c2417,#111827);box-shadow:0 0 0 1px #e8c15d33,0 6px 18px #0006;}\n.watch.premium-watch .watch-photo{border:3px solid #f1cc6e;background:radial-gradient(circle at 50% 40%,#4a351b,#100c07 78%);box-shadow:0 0 0 1px #fff4,inset 0 0 0 2px #8f6429,0 0 16px #e8bc5c44;padding:4px;}\n#modalphoto{object-fit:contain;object-position:center;max-width:min(220px,70vw);background:radial-gradient(circle,#25344a,#080d16);border:2px solid #e6c46e;border-radius:14px;padding:5px;}\n@media(max-width:520px){.watch-photo{padding:4px;border-radius:10px}.watch.premium-watch .watch-photo{padding:3px}}\n</style>\n'''
if 'id="wt-watch-photo-update"' not in index_new:
    index_new = index_new.replace("</head>", css + "</head>", 1)

premium = PREMIUM.read_text(encoding="utf-8")
old = "const PREMIUM_IMAGES = WATCH_IMAGES.slice(-20);"
arr = "const PREMIUM_IMAGES = [\n" + ",\n".join(
    f"    './watch-images/premium-gold-{i:02d}.png'" for i in range(1, 21)
) + "\n  ];"
if old in premium:
    premium_new = premium.replace(old, arr, 1)
    premium_new = premium_new.replace(
        "const PREMIUM_CASE_IMAGE = document.querySelector('#cases .case.legend .case-photo')?.src || WATCH_IMAGES[99];",
        "const PREMIUM_CASE_IMAGE = './watch-images/premium-gold-01.png';", 1
    )
elif "./watch-images/premium-gold-01.png" in premium:
    premium_new = premium
else:
    raise SystemExit("Could not find PREMIUM_IMAGES in www/premium-case-update.js; no files changed.")

# Bump the service-worker cache so existing installs fetch the new scripts/photos.
sw_new = None
if SW.exists():
    sw = SW.read_text(encoding="utf-8")
    sw_new = re.sub(r"watch-tycoon-img-v\d+", "watch-tycoon-img-v14", sw, count=1)

# Write only after all transformations have passed validation.
INDEX.write_text(index_new, encoding="utf-8")
PREMIUM.write_text(premium_new, encoding="utf-8")
if sw_new is not None:
    SW.write_text(sw_new, encoding="utf-8")
print("Done: 100 regular WebP photos + 20 gold PNG photos connected.")
print("The main HTML no longer embeds the old multi-megabyte image data array.")
