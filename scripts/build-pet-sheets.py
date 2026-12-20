#!/usr/bin/env python3
"""Build Meliodas/Elizabeth pet sheets from generated 2x2 pose art.

No usable public animated sheet exists for either character (CodexPetHub has
neither; Disgaea RPG rips on Spriters Resource are Cloudflare-blocked for
download; LINE Grand Cross stickers are watercolour with text). The pose art
in preview/gen/ was AI-generated as fan art using Zenitsu's sprite as the
style reference, then processed here: magenta chroma-key, quadrant split,
frame rows synthesised with bob/tilt/flip, same HD pipeline as zenitsu-hd2
(144x156 cells, Lanczos downscale + unsharp, WebP q95).
"""
import math
import os
from PIL import Image, ImageFilter

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CELL_W, CELL_H = 144, 156
SS = 3  # supersample factor while composing

SOURCES = {
    "meliodas": "preview/gen/media-generation-create-a-detailed-chibi-pixel-0-0acf6ca0-41a7-46bf-9b8a-582c97b68229.webp",
    "elizabeth": "preview/gen/media-generation-create-a-detailed-chibi-pixel-0-1696fe4d-45c1-4090-9e09-9a34a03f3563.webp",
}
# True 8-frame run cycles (4x2 grid, distinct leg/arm phases), generated with
# the pose art above + Zenitsu's run row as animation reference. hd2 sheets
# synthesised run rows from one pose (bob/tilt) and read as gliding.
RUN_SOURCES = {
    "meliodas": "preview/gen/media-generation-create-a-game-sprite-sheet-exa-0-6a4c003a-14da-489a-82cd-3286d3a8327b.webp",
    "elizabeth": "preview/gen/media-generation-create-a-game-sprite-sheet-exa-0-2d59e604-5d60-4489-9050-d040b640eeb7.webp",
}


def chroma_key(im: Image.Image) -> Image.Image:
    im = im.convert("RGBA")
    px = im.load()
    w, h = im.size
    for y in range(h):
        for x in range(w):
            r, g, b, _ = px[x, y]
            # distance from pure magenta; green channel is the giveaway
            key = min(r, b) - g
            if key > 90 and r > 110 and b > 110:
                a = max(0, 255 - int((key - 90) * 4))
                # despill: pull magenta fringe toward neutral
                px[x, y] = (min(r, g + 40), g, min(b, g + 40), a)
            elif key > 45 and r > 90 and b > 90:
                px[x, y] = (min(r, g + 55), g, min(b, g + 55), 255)
    return im


def poses(path: str):
    im = chroma_key(Image.open(os.path.join(ROOT, path)))
    w, h = im.size
    quads = [(0, 0), (w // 2, 0), (0, h // 2), (w // 2, h // 2)]  # idle, run, jump, react
    out = []
    for qx, qy in quads:
        q = im.crop((qx, qy, qx + w // 2, qy + h // 2))
        bbox = q.getchannel("A").getbbox()
        out.append(q.crop(bbox))
    return out


def fit(pose: Image.Image, max_h: int, max_w: int) -> Image.Image:
    scale = min(max_h / pose.height, max_w / pose.width)
    return pose.resize((round(pose.width * scale), round(pose.height * scale)), Image.LANCZOS)


def frame(pose, dy=0, tilt=0.0, flip=False, scale=1.0):
    p = pose.transpose(Image.FLIP_LEFT_RIGHT) if flip else pose
    if scale != 1.0:
        p = p.resize((round(p.width * scale), round(p.height * scale)), Image.LANCZOS)
    if tilt:
        p = p.rotate(tilt, resample=Image.BICUBIC, expand=True)
    canvas = Image.new("RGBA", (CELL_W * SS, CELL_H * SS), (0, 0, 0, 0))
    x = (canvas.width - p.width) // 2
    y = canvas.height - p.height - 3 * SS + dy * SS
    canvas.alpha_composite(p, (x, y))
    cell = canvas.resize((CELL_W, CELL_H), Image.LANCZOS)
    return cell.filter(ImageFilter.UnsharpMask(radius=1.8, percent=120, threshold=2))


def run_frames(path: str):
    """Slice 4x2 run grid; uniform scale, preserve cell-relative baseline
    offset so airborne frames sit higher than contact frames."""
    im = chroma_key(Image.open(os.path.join(ROOT, path)))
    w, h = im.size
    cw, ch = w // 4, h // 2
    cells = []
    for i in range(8):
        q = im.crop(((i % 4) * cw, (i // 4) * ch, (i % 4 + 1) * cw, (i // 4 + 1) * ch))
        bbox = q.getchannel("A").getbbox()
        cells.append((q.crop(bbox), bbox, cw, ch))
    heights = sorted(c[0].height for c in cells)
    median_h = heights[len(heights) // 2]
    scale = (138 * SS) / median_h
    # cap width
    max_w = max(c[0].width for c in cells) * scale
    if max_w > 140 * SS:
        scale *= (140 * SS) / max_w
    out = []
    for pose, bbox, cw_, ch_ in cells:
        p = pose.resize((round(pose.width * scale), round(pose.height * scale)), Image.LANCZOS)
        canvas = Image.new("RGBA", (CELL_W * SS, CELL_H * SS), (0, 0, 0, 0))
        # preserve horizontal centre and bottom offset relative to source cell
        cx = (bbox[0] + bbox[2]) / 2 / cw_
        bottom_gap = (ch_ - bbox[3]) / ch_  # fraction of cell below feet
        x = round(cx * canvas.width - p.width / 2)
        y = round(canvas.height - 3 * SS - bottom_gap * canvas.height * 0.55 - p.height)
        canvas.alpha_composite(p, (x, y))
        cell = canvas.resize((CELL_W, CELL_H), Image.LANCZOS)
        out.append(cell.filter(ImageFilter.UnsharpMask(radius=1.8, percent=120, threshold=2)))
    return out


def build(name: str, src: str):
    idle, run, jump, react = poses(src)
    idle = fit(idle, 148 * SS, 128 * SS)
    react = fit(react, 148 * SS, 132 * SS)
    jump = fit(jump, 142 * SS, 136 * SS)
    run = fit(run, 138 * SS, 138 * SS)
    run_r = run_frames(RUN_SOURCES[name])
    run_l = [f.transpose(Image.FLIP_LEFT_RIGHT) for f in run_r]
    rows = [
        [frame(idle, dy=d) for d in (0, -2, -3, -2, 0, -1)],
        run_r,
        run_l,
        [frame(jump, dy=d) for d in (6, -6, -14, -8, 2)],
        [frame(react, dy=d, scale=s) for d, s in
         ((0, 1.0), (-3, 1.03), (-5, 1.05), (-3, 1.03), (0, 1.0), (-2, 1.02))],
    ]
    sheet = Image.new("RGBA", (CELL_W * 8, CELL_H * 5), (0, 0, 0, 0))
    for r, row in enumerate(rows):
        for c, f in enumerate(row):
            sheet.alpha_composite(f, (c * CELL_W, r * CELL_H))
    out = os.path.join(ROOT, f"public/pet/{name}-hd3.webp")
    sheet.save(out, "WEBP", quality=95)
    print(out, sheet.size, os.path.getsize(out), "bytes")
    return sheet


if __name__ == "__main__":
    for name, src in SOURCES.items():
        build(name, src)
