"""Builds the site icons from the MedMate logo: the "MedMate" wordmark exactly as in the site header (forest-green
"Med", gold "Mate", Outfit Bold) centred on a white square. Matched to the logo on 29 November 2026 at the founder's
request (the earlier icon had white "Med" on a forest-green gradient, chosen 16 October 2026, "no MM").
Run from MedMate-Website/: python3 scripts/make-favicons.py [path-to-Outfit[wght].ttf]
Writes src/app/favicon.ico (16, 32, 48 px), src/app/icon.png (512), src/app/apple-icon.png (180),
public/icon-192.png and public/logo.png (manifest, schema.org logo) and brand/logo/medmate-icon-1024.png."""
import sys
from PIL import Image, ImageDraw, ImageFont

FONT = sys.argv[1] if len(sys.argv) > 1 else "brand/fonts/Outfit[wght].ttf"
LIGHT, DARK = (47, 125, 82), (27, 61, 41)  # forest green: top-left glow to bottom-right
GOLD, WHITE = (217, 166, 72), (255, 255, 255)  # warm gold, restored 21 Nov 2026 with the forest-and-gold palette


def artwork(size):
    # Same colours as the header logo: white ground, forest "Med", gold "Mate"
    im = Image.new("RGBA", (size, size), WHITE + (255,))
    d = ImageDraw.Draw(im)
    # Wordmark: about 84% of the width, capitals centred just above the middle
    f = ImageFont.truetype(FONT, 100)
    f.set_variation_by_axes([700])
    kern = -0.035  # same tightening between "Med" and "Mate" as the site's wordmark
    width = d.textlength("Med", font=f) + d.textlength("Mate", font=f) + kern * 100
    px_size = 100 * size * 0.837 / width
    f = ImageFont.truetype(FONT, px_size)
    f.set_variation_by_axes([700])
    w_med = d.textlength("Med", font=f) + kern * px_size
    w_all = w_med + d.textlength("Mate", font=f)
    x = (size - w_all) / 2
    top = f.getbbox("M", anchor="ls")[1]  # negative: cap height above the baseline
    base = size * 0.494 - top / 2
    d.text((x, base), "Med", font=f, fill=DARK, anchor="ls")
    d.text((x + w_med, base), "Mate", font=f, fill=GOLD, anchor="ls")
    return im


master = artwork(1024)
master.convert("RGB").save("brand/logo/medmate-icon-1024.png", optimize=True)
scaled = lambda s: master.resize((s, s), Image.LANCZOS)
frames = [scaled(s) for s in (16, 32, 48)]
frames[2].save("src/app/favicon.ico", format="ICO", sizes=[(16, 16), (32, 32), (48, 48)], append_images=frames[:2])
scaled(512).convert("RGB").save("src/app/icon.png", optimize=True)
scaled(180).convert("RGB").save("src/app/apple-icon.png", optimize=True)
scaled(192).convert("RGB").save("public/icon-192.png", optimize=True)
scaled(512).convert("RGB").save("public/logo.png", optimize=True)
print("ok")
