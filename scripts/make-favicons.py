"""Builds the site icons from the MedMate wordmark (Outfit Bold).
Browser icons (favicon.ico, icon.png, apple-icon.png, icon-192.png): white "Med" + gold "Mate" on a forest-green
gradient, per the founder on 30 November 2026 ("keep the green background one, not the white background").
public/logo.png (schema.org logo) and brand/logo/medmate-icon-1024.png stay as the header logo: forest "Med" + gold
"Mate" on white (29 November 2026).
Run from MedMate-Website/: python3 scripts/make-favicons.py [path-to-Outfit[wght].ttf]
Writes src/app/favicon.ico (16, 32, 48 px), src/app/icon.png (512), src/app/apple-icon.png (180),
public/icon-192.png and public/logo.png (manifest, schema.org logo) and brand/logo/medmate-icon-1024.png."""
import sys
from PIL import Image, ImageDraw, ImageFont

FONT = sys.argv[1] if len(sys.argv) > 1 else "brand/fonts/Outfit[wght].ttf"
LIGHT, DARK = (47, 125, 82), (27, 61, 41)  # forest green: top-left glow to bottom-right
GOLD, WHITE = (217, 166, 72), (255, 255, 255)  # warm gold, restored 21 Nov 2026 with the forest-and-gold palette


def gradient(size):
    # Forest green, lighter at the top-left, darker at the bottom-right
    g = Image.new("RGBA", (size, size))
    px = g.load()
    for y in range(size):
        for x in range(size):
            t = (x + y) / (2 * (size - 1))
            px[x, y] = tuple(round(LIGHT[i] + (DARK[i] - LIGHT[i]) * t) for i in range(3)) + (255,)
    return g


def artwork(size, green=False):
    # green=True: white "Med" + gold "Mate" on forest green (browser icons); else the header logo on white
    im = gradient(size) if green else Image.new("RGBA", (size, size), WHITE + (255,))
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
    d.text((x, base), "Med", font=f, fill=WHITE if green else DARK, anchor="ls")
    d.text((x + w_med, base), "Mate", font=f, fill=GOLD, anchor="ls")
    return im


master = artwork(1024)  # header logo on white: brand file + schema.org logo
master.convert("RGB").save("brand/logo/medmate-icon-1024.png", optimize=True)
master.resize((512, 512), Image.LANCZOS).convert("RGB").save("public/logo.png", optimize=True)
icon = artwork(1024, green=True)  # browser icons on green
icon.convert("RGB").save("brand/logo/medmate-icon-green-1024.png", optimize=True)
scaled = lambda s: icon.resize((s, s), Image.LANCZOS)
frames = [scaled(s) for s in (16, 32, 48)]
frames[2].save("src/app/favicon.ico", format="ICO", sizes=[(16, 16), (32, 32), (48, 48)], append_images=frames[:2])
scaled(512).convert("RGB").save("src/app/icon.png", optimize=True)
scaled(180).convert("RGB").save("src/app/apple-icon.png", optimize=True)
scaled(192).convert("RGB").save("public/icon-192.png", optimize=True)
print("ok")
