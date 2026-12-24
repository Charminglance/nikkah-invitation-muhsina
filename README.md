<div align="center">

<h1>Digital Nikah Invitation Template</h1>

<p><em>A warm cream, vermilion, sunlit gold, and midnight navy static web invitation with a 3D envelope opening and editorial layout.</em></p>

<p>
  <img alt="Stack" src="https://img.shields.io/badge/Stack-HTML%20%C2%B7%20CSS%20%C2%B7%20JS-21233B?style=flat-square&labelColor=FDFBEF">
  <img alt="Palette" src="https://img.shields.io/badge/Theme-Vermilion%20%26%20Cream-EB590D?style=flat-square&labelColor=FDFBEF">
  <img alt="Build" src="https://img.shields.io/badge/Build-None%20Required-F9B742?style=flat-square&labelColor=21233B">
  <img alt="Responsive" src="https://img.shields.io/badge/Layout-Mobile%20First-6F8B3F?style=flat-square&labelColor=FDFBEF">
</p>

</div>

---

## Features

- **5-Act 3D Envelope Opening:** Tap the burnished vermilion-and-gold heart wax seal to trigger a petal burst, fold open the linen flap (revealing a navy-and-gold damask liner), draw the inner letter card clear of the pocket, and dissolve into the main page. Includes pointer-reactive 3D tilt, twinkling navy starfield, skip, and replay controls.
- **Editorial Layout & 3D Motion:** Mixes clean letterpress paper cards with pointer-tracked specular sheen, gold-edged animated silk wave transitions between bands, a starry midnight navy Quranic verse section with an Islamic arch outline and 3D orbital wreath, balanced counter-tilted couple cards with hover tilt, a concentric walnut woodgrain embroidery hoop date frame, a scroll-settling postcard map with postmark stamp, scattered postage-stamp countdown tiles with crisp vertical roll ticks, and a minimal desktop left-edge chapter rail.
- **Embroidered Floral Artwork:** Transparent WebP corner bows, rose sprays, a rotating circular wreath, and a vine divider tinted to match the vermilion, ivory, gold, and olive palette.
- **Motion, Blessing & Audio:** Scroll-velocity-reactive canvas petals (kept behind foreground text cards except during bursts), discrete speck cotton-paper grain, subtle parallax, a GPU-accelerated scroll progress line, an interactive **Say Ameen** golden petal burst in the prayer section, and looping background audio (`song.mp3`) with smooth fade-in/out that pauses automatically when you minimize or switch tabs.
- **Built-in Utilities:** Live countdown timer, Google Maps embed and directions button, `.ics` calendar download, copy venue link, WhatsApp share, and Web Share API fallback.
- **Static & Accessible:** Plain HTML, CSS, and JavaScript with no frameworks or build tools. Single-layer controls with full focus states, responsive across mobile and desktop, and respectful of `prefers-reduced-motion`.

---

## Color System

All colors live in `:root` at the top of [`styles.css`](styles.css), so changing the theme takes one edit.

| Swatch | Name | Used For | Hex |
| :--- | :--- | :--- | :--- |
| ![#EB590D](https://img.shields.io/badge/-%20-EB590D?style=flat-square) | **Vermilion** | Primary accents, script headings, flowers | `#EB590D` |
| ![#C44006](https://img.shields.io/badge/-%20-C44006?style=flat-square) | **Deep Vermilion** | Primary buttons, hover states, readable links | `#C44006` |
| ![#FDFBEF](https://img.shields.io/badge/-%20-FDFBEF?style=flat-square) | **Warm Cream** | Main stationery background and light ink | `#FDFBEF` |
| ![#F6EED4](https://img.shields.io/badge/-%20-F6EED4?style=flat-square) | **Parchment Wash** | Soft section wash behind countdown stamps | `#F6EED4` |
| ![#21233B](https://img.shields.io/badge/-%20-21233B?style=flat-square) | **Midnight Navy** | Envelope stage, verse band, footer, body ink | `#21233B` |
| ![#F9B742](https://img.shields.io/badge/-%20-F9B742?style=flat-square) | **Arch Gold** | Wax seal, borders, hairline dividers | `#F9B742` |
| ![#6F8B3F](https://img.shields.io/badge/-%20-6F8B3F?style=flat-square) | **Olive Leaf** | Botanical stem and accent details | `#6F8B3F` |

---

## Typography

Loaded via Google Fonts:

- **Script:** `Great Vibes` for couple names and section titles
- **Arabic:** `Amiri` for Bismillah, Quranic verse, and Dua
- **Serif:** `Cormorant Garamond` for dates, numbers, translations, and family details
- **UI Sans:** `Jost` for controls and plain sentence-case labels

---

## Project Structure

```text
.
├── index.html                        # Markup for envelope stage and all invitation bands
├── styles.css                        # Theme tokens, editorial layout, and motion rules
├── script.js                         # Opening sequence, petals, parallax, countdown, ICS, share
├── song.mp3                          # Optional looping background audio
└── assets/
    ├── favicon.svg                   # Navy, gold, and vermilion monogram icon
    ├── floral-corner-top.webp        # Embroidered corner bow and vermilion vine
    ├── floral-bottom-spray.webp      # Symmetrical vermilion rose and lace spray
    ├── floral-wreath.webp            # Circular wreath for dark and light sections
    └── floral-divider.webp           # Horizontal vine divider
```

---

## Run Locally

No build step or package installs needed.

```bash
git clone https://github.com/Charminglance/nikkah-invitation-muhsina.git
cd nikkah-invitation-muhsina

python -m http.server 8000
```

Open `http://localhost:8000` in your browser.

---

## Adapt It for Your Own Event

1. **Copy & Venue:** Replace the names, family lines, date, Hijri date, and Google Maps embed URL in [`index.html`](index.html).
2. **Colors:** Edit the `:root` variables at the top of [`styles.css`](styles.css) to match any palette.
3. **Countdown & Calendar:** Update `NIKAH_UTC`, `buildIcs()`, `shareText`, and the copy-venue text in [`script.js`](script.js).
4. **Audio:** Swap [`song.mp3`](song.mp3) with your own track (keep the same filename or update the `<audio>` tag).
5. **Deploy:** Host directly from `main` on **GitHub Pages**, **Vercel**, or **Netlify** with no build command.
