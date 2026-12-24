"""Generate the watercolor-style floral corner artwork (SVG) for the wedding site."""
import math
import random
from pathlib import Path

random.seed(11)

LEAF_PALS = {
    "olive": {"a": "#9DB06A", "b": "#6F8B3F", "vein": "#DCE6B8"},
    "sage": {"a": "#A9BC7E", "b": "#7E9A55", "vein": "#E4EDC8"},
    "deep": {"a": "#7E9A4C", "b": "#4F6B2C", "vein": "#C9D89C"},
    "moss": {"a": "#8FA55C", "b": "#5D7A35", "vein": "#D4E0A9"},
}

ROSE_PALS = {
    "orange": {"outer1": "#F29A4B", "outer2": "#E4721F", "mid1": "#E87A2C", "mid2": "#CF5A15",
               "in1": "#D6611A", "in2": "#B4460D", "core": "#9C3A09", "hi": "#F8B271", "line": "#8F380A"},
    "cream": {"outer1": "#FFFCF2", "outer2": "#F7E8C6", "mid1": "#FBF1DA", "mid2": "#EBD5A5",
              "in1": "#F5E4BD", "in2": "#DDBF84", "core": "#C9A25E", "hi": "#FFFFFF", "line": "#C9A25E"},
    "peach": {"outer1": "#FBE0A6", "outer2": "#F1BE63", "mid1": "#F7D188", "mid2": "#E5A845",
              "in1": "#EDB85A", "in2": "#D2922F", "core": "#B0761F", "hi": "#FDEEC8", "line": "#A9701D"},
}

grads = []


def add_grad(c1, c2):
    gid = f"g{len(grads)}"
    grads.append(
        f'<linearGradient id="{gid}" x1="0.15" y1="0" x2="0.85" y2="1">'
        f'<stop offset="0" stop-color="{c1}"/><stop offset="1" stop-color="{c2}"/></linearGradient>'
    )
    return gid


def leaf(x, y, angle, length, width, pal_name="olive", shade=1.0):
    pal = LEAF_PALS[pal_name]
    gid = add_grad(pal["a"], pal["b"])
    d = (f"M 0 0 C {width:.1f} {-length*0.26:.1f}, {width*0.86:.1f} {-length*0.74:.1f}, 0 {-length:.1f} "
         f"C {-width*0.86:.1f} {-length*0.74:.1f}, {-width:.1f} {-length*0.26:.1f}, 0 0 Z")
    rib = f"M 0 {-length*0.07:.1f} Q {width*0.16:.1f} {-length*0.52:.1f} 0 {-length*0.92:.1f}"
    return (f'<g transform="translate({x:.1f} {y:.1f}) rotate({angle:.1f})" opacity="{shade}">'
            f'<path d="{d}" fill="url(#{gid})"/>'
            f'<path d="{rib}" fill="none" stroke="{pal["vein"]}" stroke-width="{max(0.9, length*0.02):.1f}" '
            f'stroke-linecap="round" opacity=".6"/></g>')


def rose(x, y, r, kind="orange", rot=0.0, shadow=True):
    pal = ROSE_PALS[kind]
    g_outer = add_grad(pal["outer1"], pal["outer2"])
    g_mid = add_grad(pal["mid1"], pal["mid2"])
    g_in = add_grad(pal["in1"], pal["in2"])
    g_core = add_grad(pal["core"], pal["in2"])
    parts = []
    if shadow:
        parts.append(f'<ellipse cx="0" cy="{r*0.08:.1f}" rx="{r*1.08:.1f}" ry="{r*1.02:.1f}" '
                     f'fill="{pal["line"]}" opacity=".16" filter="url(#blur)"/>')
    layers = [(1.0, 6, 0, g_outer), (0.74, 5, 30, g_mid), (0.5, 5, 8, g_in)]
    sw = max(0.8, r * 0.022)
    petals = []
    for scale, n, off, gid in layers:
        for i in range(n):
            ang = off + i * 360 / n + random.uniform(-5, 5)
            s = r * scale * random.uniform(0.93, 1.07)
            p = (f"M 0 0 C {s*0.60:.1f} {-s*0.06:.1f}, {s*0.68:.1f} {-s*0.70:.1f}, {s*0.12:.1f} {-s:.1f} "
                 f"C {-s*0.50:.1f} {-s*0.92:.1f}, {-s*0.62:.1f} {-s*0.10:.1f}, 0 0 Z")
            petals.append(f'<g transform="rotate({ang:.1f})"><path d="{p}" fill="url(#{gid})" '
                          f'stroke="{pal["line"]}" stroke-opacity=".3" stroke-width="{sw:.2f}"/></g>')
    # core swirl
    cr = r * 0.17
    petals.append(f'<circle r="{cr:.1f}" fill="url(#{g_core})" stroke="{pal["line"]}" stroke-opacity=".35" stroke-width="{sw:.2f}"/>')
    petals.append(f'<path d="M {-cr*0.7:.1f} {-cr*0.05:.1f} A {cr*0.72:.1f} {cr*0.72:.1f} 0 1 1 {cr*0.45:.1f} {cr*0.5:.1f}" '
                  f'fill="none" stroke="{pal["hi"]}" stroke-width="{max(1.0, r*0.035):.1f}" stroke-linecap="round" opacity=".8"/>')
    return (f'<g transform="translate({x:.1f} {y:.1f}) rotate({rot:.1f})">' + "".join(parts) +
            "".join(petals) + "</g>")


def blossom(x, y, r, rot=0.0, petal="#FFF6E0", petal2="#F3DFB8", centre="#E8A93C"):
    gid = add_grad(petal, petal2)
    g_c = add_grad("#F6C768", centre)
    out = [f'<g transform="translate({x:.1f} {y:.1f}) rotate({rot:.1f})">']
    for i in range(5):
        out.append(f'<ellipse cx="0" cy="{-r*0.58:.1f}" rx="{r*0.42:.1f}" ry="{r*0.58:.1f}" fill="url(#{gid})" '
                   f'stroke="#D9BC86" stroke-opacity=".45" stroke-width="{max(0.7, r*0.05):.1f}" transform="rotate({72*i})"/>')
    out.append(f'<circle r="{r*0.24:.1f}" fill="url(#{g_c})"/>')
    for i in range(6):
        a = math.radians(i * 60 + 15)
        out.append(f'<circle cx="{math.cos(a)*r*0.14:.1f}" cy="{math.sin(a)*r*0.14:.1f}" r="{max(0.7, r*0.045):.1f}" fill="#B97D22" opacity=".8"/>')
    out.append("</g>")
    return "".join(out)


def bud(x, y, r, rot=0.0, kind="orange"):
    pal = ROSE_PALS[kind]
    g1 = add_grad(pal["outer1"], pal["outer2"])
    g2 = add_grad("#8FA55C", "#5D7A35")
    body = (f"M 0 0 C {r*0.62:.1f} {-r*0.2:.1f}, {r*0.66:.1f} {-r*0.95:.1f}, 0 {-r*1.35:.1f} "
            f"C {-r*0.66:.1f} {-r*0.95:.1f}, {-r*0.62:.1f} {-r*0.2:.1f}, 0 0 Z")
    sep_l = f"M 0 {r*0.25:.1f} C {-r*0.25:.1f} {-r*0.1:.1f}, {-r*0.9:.1f} {-r*0.35:.1f}, {-r*1.0:.1f} {-r*0.75:.1f} C {-r*0.55:.1f} {-r*0.6:.1f}, {-r*0.2:.1f} {-r*0.35:.1f}, 0 {r*0.25:.1f} Z"
    sep_r = f"M 0 {r*0.25:.1f} C {r*0.25:.1f} {-r*0.1:.1f}, {r*0.9:.1f} {-r*0.35:.1f}, {r*1.0:.1f} {-r*0.75:.1f} C {r*0.55:.1f} {-r*0.6:.1f}, {r*0.2:.1f} {-r*0.35:.1f}, 0 {r*0.25:.1f} Z"
    calyx = f"M 0 {r*0.55:.1f} C {-r*0.5:.1f} {r*0.2:.1f}, {-r*0.35:.1f} {-r*0.3:.1f}, 0 {-r*0.35:.1f} C {r*0.35:.1f} {-r*0.3:.1f}, {r*0.5:.1f} {r*0.2:.1f}, 0 {r*0.55:.1f} Z"
    return (f'<g transform="translate({x:.1f} {y:.1f}) rotate({rot:.1f})">'
            f'<path d="{sep_l}" fill="url(#{g2})"/><path d="{sep_r}" fill="url(#{g2})"/>'
            f'<path d="{body}" fill="url(#{g1})" stroke="{pal["line"]}" stroke-opacity=".3" stroke-width="{max(0.7, r*0.04):.1f}"/>'
            f'<path d="M {-r*0.12:.1f} {-r*0.35:.1f} Q {-r*0.3:.1f} {-r*0.75:.1f} {-r*0.05:.1f} {-r*1.1:.1f}" fill="none" stroke="{pal["hi"]}" stroke-width="{max(0.8, r*0.06):.1f}" stroke-linecap="round" opacity=".7"/>'
            f'<path d="{calyx}" fill="url(#{g2})"/></g>')


def sprig(x, y, angle, length, n=4, pal="olive", flip=1):
    """A small stem with tiny leaves along it."""
    sx, sy = math.sin(math.radians(angle)), -math.cos(math.radians(angle))
    gid = add_grad(LEAF_PALS[pal]["a"], LEAF_PALS[pal]["b"])
    out = [f'<path d="M {x:.1f} {y:.1f} Q {x + sx*length*0.5 + flip*length*0.06:.1f} {y + sy*length*0.5:.1f} '
           f'{x + sx*length:.1f} {y + sy*length:.1f}" fill="none" stroke="#6F8B3F" stroke-width="2.2" stroke-linecap="round" opacity=".85"/>']
    for i in range(n):
        t = (i + 1) / (n + 0.6)
        px, py = x + sx * length * t, y + sy * length * t
        for side in (-1, 1):
            a = angle + side * (38 + random.uniform(-8, 8))
            ll = length * 0.30 * (1.05 - t * 0.35)
            ww = ll * 0.30
            d = (f"M 0 0 C {ww:.1f} {-ll*0.26:.1f}, {ww*0.86:.1f} {-ll*0.74:.1f}, 0 {-ll:.1f} "
                 f"C {-ww*0.86:.1f} {-ll*0.74:.1f}, {-ww:.1f} {-ll*0.26:.1f}, 0 0 Z")
            out.append(f'<g transform="translate({px:.1f} {py:.1f}) rotate({a:.1f})"><path d="{d}" fill="url(#{gid})"/></g>')
    return "".join(out)


def build():
    random.seed(11)
    W = H = 640
    back, front = [], []

    # ---- back foliage: splayed leaves under the whole spray along the spine
    spine = [(70, 560), (160, 520), (250, 470), (330, 410), (400, 330), (455, 250), (510, 170), (560, 95)]
    for i, (cx, cy) in enumerate(spine):
        n = 6 if i < 3 else 4
        for _ in range(n):
            ang = random.uniform(-20, 120) if i < 2 else random.uniform(-35, 100)
            # bias outward from the spine direction (~ -45deg): spread around up/left
            ang = random.choice([random.uniform(270, 355), random.uniform(0, 60), random.uniform(200, 270)])
            if i >= 4:
                ang = random.uniform(300, 380)  # aim toward upper right tip
            L = random.uniform(70, 118) * (1 - i * 0.07)
            wd = L * random.uniform(0.26, 0.34)
            pal = random.choice(["olive", "sage", "deep", "moss"])
            back.append(leaf(cx + random.uniform(-18, 18), cy + random.uniform(-18, 18), ang, L, wd,
                             pal, shade=random.uniform(0.82, 1.0)))

    # sprigs (delicate stems reaching out)
    for (x, y, a, L, pal, fl) in [
        (30, 360, -38, 150, "sage", 1), (150, 250, 40, 150, "olive", -1), (330, 610, 55, 135, "sage", 1),
        (400, 210, 55, 150, "moss", 1), (530, 250, 25, 120, "sage", -1), (600, 150, 40, 100, "olive", 1),
        (250, 590, -20, 110, "olive", 1), (65, 470, 50, 120, "moss", -1),
    ]:
        front.append(sprig(x, y, a, L, n=4, pal=pal, flip=fl))

    # ---- small foliage fillers (front leaves hugging the flowers)
    filler = [
        (40, 610, 20, 95, 26, "deep"), (150, 600, 60, 80, 24, "olive"), (300, 540, 15, 78, 22, "sage"),
        (360, 300, 285, 86, 24, "deep"), (245, 380, 305, 76, 22, "moss"), (490, 300, 40, 70, 20, "olive"),
        (120, 330, 320, 76, 22, "deep"), (420, 150, 30, 66, 19, "sage"), (530, 120, 20, 56, 16, "moss"),
        (585, 60, 45, 58, 16, "olive"), (20, 470, 290, 90, 25, "sage"), (480, 450, 310, 66, 19, "deep"),
        (215, 610, 100, 72, 20, "moss"),
    ]
    for (x, y, a, L, w_, pal) in filler:
        front.append(leaf(x, y, a, L, w_, pal, shade=0.96))

    # ---- blossoms (small cream flowers tucked between)
    blossoms = [(36, 455, 21, 10), (300, 395, 19, 25), (445, 330, 21, 5), (530, 235, 17, 30),
                (250, 590, 20, 12), (485, 120, 15, 20), (150, 320, 17, 0), (590, 190, 14, 15),
                (380, 470, 18, 22), (70, 620, 18, 8)]
    for (x, y, r, rot) in blossoms:
        front.append(blossom(x, y, r, rot))

    # ---- hero roses (big -> small along the taper)
    roses = [
        (118, 512, 92, "cream", 12), (228, 562, 82, "orange", -8), (52, 402, 74, "orange", 20),
        (322, 492, 72, "cream", -14), (176, 400, 62, "peach", 8), (394, 388, 64, "orange", 28),
        (276, 318, 50, "cream", 0), (96, 300, 46, "orange", -18), (462, 278, 46, "peach", 15),
        (364, 222, 40, "orange", -6), (510, 186, 33, "cream", 22), (346, 560, 40, "peach", -25),
    ]
    for (x, y, r, kind, rot) in roses:
        front.append(rose(x, y, r, kind, rot))

    # ---- buds near the tip and edges
    buds = [(430, 122, 15, 28, "orange"), (556, 84, 13, 38, "orange"), (588, 132, 12, 55, "peach"),
            (24, 250, 13, -22, "orange"), (232, 240, 12, -15, "peach"), (480, 60, 10, 20, "orange"),
            (140, 190, 11, 10, "orange"), (620, 200, 10, 50, "orange")]
    for (x, y, r, rot, kind) in buds:
        front.append(bud(x, y, r, rot, kind))

    # ---- gold berries + dust
    for _ in range(26):
        cx = random.gauss(260, 150)
        cy = random.gauss(420, 150)
        if not (20 < cx < 620 and 40 < cy < 620):
            continue
        r = random.uniform(2.2, 5.2)
        front.append(f'<circle cx="{cx:.1f}" cy="{cy:.1f}" r="{r:.1f}" fill="#E7B04B" opacity="{random.uniform(0.55, 0.95):.2f}"/>')
        front.append(f'<circle cx="{cx - r*0.3:.1f}" cy="{cy - r*0.3:.1f}" r="{r*0.35:.1f}" fill="#FBE3A6" opacity=".85"/>')

    defs = ("<defs>"
            '<filter id="blur" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="4"/></filter>'
            '<filter id="wc" x="-5%" y="-5%" width="110%" height="110%">'
            '<feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="2" seed="4" result="n"/>'
            '<feDisplacementMap in="SourceGraphic" in2="n" scale="4" xChannelSelector="R" yChannelSelector="G"/>'
            '</filter>'
            + "".join(grads) + "</defs>")

    svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" fill="none" role="img" aria-label="Watercolor floral bouquet">'
           + defs +
           '<g filter="url(#wc)">' + "".join(back) + "".join(front) + "</g></svg>")
    return svg


if __name__ == "__main__":
    out = Path(__file__).resolve().parent.parent / "assets" / "floral-corner.svg"
    out.write_text(build(), encoding="utf-8")
    print("wrote", out, out.stat().st_size, "bytes")
