#!/usr/bin/env python3
"""Generate PWA icons for the 4mini carb-setting diagnosis app.

Code-drawn only (Pillow). Motif: a main jet seen from above --
hexagonal head, centre orifice and screwdriver slot -- in the app's
cream (#f4f0e8) x red (#c73722) palette with ink (#191713) accents.
"""
import math
from pathlib import Path

from PIL import Image, ImageDraw

CREAM = (244, 240, 232, 255)   # #f4f0e8
RED = (199, 55, 34, 255)       # #c73722
INK = (25, 23, 19, 255)        # #191713

OUT = Path(__file__).resolve().parent.parent / "icons"
SS = 4  # supersampling factor


def hexagon(cx, cy, r, rot_deg=-90):
    return [
        (cx + r * math.cos(math.radians(rot_deg + 60 * i)),
         cy + r * math.sin(math.radians(rot_deg + 60 * i)))
        for i in range(6)
    ]


def draw_icon(size, maskable=False):
    s = size * SS
    img = Image.new("RGBA", (s, s), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    c = s / 2

    # Background: full-bleed red for maskable, rounded red tile otherwise.
    if maskable:
        d.rectangle([0, 0, s, s], fill=RED)
        motif_r = s * 0.30          # keep inside maskable safe zone
    else:
        d.rounded_rectangle([0, 0, s - 1, s - 1], radius=s * 0.22, fill=RED)
        motif_r = s * 0.34

    # Dial ring around the jet (cream, with tick marks).
    ring_r = motif_r * 1.18
    d.ellipse([c - ring_r, c - ring_r, c + ring_r, c + ring_r],
              outline=CREAM, width=int(s * 0.022))
    for i in range(12):
        a = math.radians(i * 30)
        r1, r2 = ring_r * 0.90, ring_r * 0.99
        d.line([c + r1 * math.cos(a), c + r1 * math.sin(a),
                c + r2 * math.cos(a), c + r2 * math.sin(a)],
               fill=CREAM, width=int(s * 0.016))

    # Jet head: cream hexagon with ink outline.
    hex_pts = hexagon(c, c, motif_r)
    d.polygon(hex_pts, fill=CREAM)
    d.line(hex_pts + [hex_pts[0]], fill=INK, width=int(s * 0.020), joint="curve")

    # Screwdriver slot across the head.
    slot_w = motif_r * 1.45
    slot_h = motif_r * 0.30
    d.rounded_rectangle([c - slot_w / 2, c - slot_h / 2,
                         c + slot_w / 2, c + slot_h / 2],
                        radius=slot_h / 2, fill=INK)

    # Centre orifice: red hole with cream rim, on top of the slot.
    hole_r = motif_r * 0.34
    d.ellipse([c - hole_r, c - hole_r, c + hole_r, c + hole_r],
              fill=RED, outline=CREAM, width=int(s * 0.018))
    dot_r = motif_r * 0.13
    d.ellipse([c - dot_r, c - dot_r, c + dot_r, c + dot_r], fill=INK)

    return img.resize((size, size), Image.LANCZOS)


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    draw_icon(192).save(OUT / "icon-192.png")
    draw_icon(512).save(OUT / "icon-512.png")
    draw_icon(512, maskable=True).save(OUT / "icon-maskable-512.png")
    draw_icon(180).save(OUT / "apple-touch-icon.png")
    print("wrote", sorted(p.name for p in OUT.glob("*.png")))


if __name__ == "__main__":
    main()
