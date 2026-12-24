"""Cut the watercolor couple illustration out of its cream paper background -> transparent webp."""
from collections import deque
from pathlib import Path

from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
src = Image.open(ROOT / "assets" / "couple-raw.jpg").convert("RGB")
w, h = src.size
px = src.load()
bg = px[4, 4]
TOL = 20


def is_bg(r, g, b):
    return abs(r - bg[0]) <= TOL and abs(g - bg[1]) <= TOL and abs(b - bg[2]) <= TOL


mask = bytearray(w * h)
q = deque()
for x in range(w):
    for y in (0, h - 1):
        if is_bg(*px[x, y]):
            mask[y * w + x] = 1
            q.append((x, y))
for y in range(h):
    for x in (0, w - 1):
        if not mask[y * w + x] and is_bg(*px[x, y]):
            mask[y * w + x] = 1
            q.append((x, y))
while q:
    x, y = q.popleft()
    for nx, ny in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
        if 0 <= nx < w and 0 <= ny < h and not mask[ny * w + nx] and is_bg(*px[nx, ny]):
            mask[ny * w + nx] = 1
            q.append((nx, ny))

# soft edge: 2px band around the cut-out gets partial alpha from colour distance
m_img = Image.frombytes("L", (w, h), bytes(255 if v else 0 for v in mask))
dilated = m_img.filter(ImageFilter.MaxFilter(5)).tobytes()
alpha = bytearray(w * h)
for i in range(w * h):
    if mask[i]:
        alpha[i] = 0
    elif dilated[i]:
        r, g, b = px[i % w, i // w]
        d = max(abs(r - bg[0]), abs(g - bg[1]), abs(b - bg[2]))
        alpha[i] = max(0, min(255, int((d - 8) / 18 * 255)))
    else:
        alpha[i] = 255

rgba = src.convert("RGBA")
rgba.putalpha(Image.frombytes("L", (w, h), bytes(alpha)))
bbox = Image.frombytes("L", (w, h), bytes(alpha)).getbbox()
pad = 10
bbox = (max(0, bbox[0] - pad), max(0, bbox[1] - pad), min(w, bbox[2] + pad), min(h, bbox[3] + pad))
rgba = rgba.crop(bbox)
new_w = 640
rgba = rgba.resize((new_w, round(rgba.height * new_w / rgba.width)), Image.LANCZOS)
out = ROOT / "assets" / "couple.webp"
rgba.save(out, "WEBP", quality=90, method=6)
print("wrote", out, rgba.size, out.stat().st_size, "bytes")

# preview on the site cream so the edge can be checked
preview = Image.new("RGB", rgba.size, (254, 251, 239))
preview.paste(rgba, (0, 0), rgba)
preview.save(Path(r"C:\Users\SAFEEL\AppData\Local\Temp") / "couple-cut.jpg", quality=82)
