<div align="center">

<h1>Digital Nikah Invitation Template</h1>

<p><em>A red, white, and champagne-gold static web invitation with a 3D envelope opening and editorial layout.</em></p>

<p>
  <img alt="Stack" src="https://img.shields.io/badge/Stack-HTML%20%C2%B7%20CSS%20%C2%B7%20JS-6B0F21?style=flat-square&labelColor=FAF4F3">
  <img alt="Palette" src="https://img.shields.io/badge/Theme-Crimson%20%26%20Ivory-9E1B32?style=flat-square&labelColor=FAF4F3">
  <img alt="Build" src="https://img.shields.io/badge/Build-None%20Required-C89B4B?style=flat-square&labelColor=FAF4F3">
  <img alt="Responsive" src="https://img.shields.io/badge/Layout-Mobile%20First-2A1015?style=flat-square&labelColor=FAF4F3">
</p>

</div>

---

## Features

- **5-Act 3D Envelope Opening:** Tap the gold heart wax seal to trigger a petal burst, fold open the linen flap (revealing a crimson damask liner), draw the inner letter card clear of the pocket, and dissolve into the main page. Includes skip and replay controls.
- **Editorial Layout:** Mixes double-bezel cards, a deep crimson Quranic verse band, tilted overlapping couple cards with pointer hover tilt, a wooden embroidery hoop date frame, a tilted postcard map, and scattered postage-stamp countdown tiles with flip ticks.
- **Embroidered Floral Artwork:** Transparent WebP corner bows, rose sprays, a rotating circular wreath, and a vine divider made to sit cleanly over both ivory linen and deep crimson.
- **Motion & Background Audio:** Scroll-velocity-reactive canvas petals and gold motes, subtle parallax, a top scroll progress line, light paper grain, and looping background audio (`song.mp3`) with smooth fade-in/out and an equalizer toggle.
- **Built-in Utilities:** Live countdown timer, Google Maps embed and directions button, `.ics` calendar download, copy venue link, WhatsApp share, and Web Share API fallback.
- **Static & Accessible:** Plain HTML, CSS, and JavaScript with no frameworks or build tools. Responsive on phones and desktops, keyboard-friendly, and respectful of `prefers-reduced-motion`.

---

## Color System

All colors live in `:root` at the top of [`styles.css`](styles.css), so changing the theme takes one quick edit.

| Swatch | Name | Used For | Hex |
| :--- | :--- | :--- | :--- |
| ![#9E1B32](https://img.shields.io/badge/-%20-9E1B32?style=flat-square) | **Bridal Crimson** | Primary accents, script headings, buttons | `#9E1B32` |
| ![#6B0F21](https://img.shields.io/badge/-%20-6B0F21?style=flat-square) | **Velvet Wine** | Envelope stage, verse band, footer | `#6B0F21` |
| ![#FFFDFB](https://img.shields.io/badge/-%20-FFFDFB?style=flat-square) | **Silk Ivory** | Letterpress cards and main stationery | `#FFFDFB` |
| ![#FAF4F3](https://img.shields.io/badge/-%20-FAF4F3?style=flat-square) | **Pearl Linen** | Soft outer paper background | `#FAF4F3` |
| ![#C89B4B](https://img.shields.io/badge/-%20-C89B4B?style=flat-square) | **Champagne Gold** | Wax seal, borders, hairline dividers | `#C89B4B` |
| ![#2A1015](https://img.shields.io/badge/-%20-2A1015?style=flat-square) | **Espresso Burgundy** | Body text with strong contrast | `#2A1015` |

---

## Typography

Loaded via Google Fonts:

- **Script:** `Great Vibes` for couple names and section titles
- **Arabic:** `Amiri` for Bismillah, Quranic verse, and Dua
- **Serif:** `Cormorant Garamond` for dates, numbers, translations, and family details
- **UI Sans:** `Jost` for small tracked labels and buttons

---

## Project Structure

```text
.
├── index.html                        # Markup for envelope stage and all invitation bands
├── styles.css                        # Theme tokens, editorial layout, and motion rules
├── script.js                         # Opening sequence, petals, parallax, countdown, ICS, share
├── song.mp3                          # Optional looping background audio
└── assets/
    ├── favicon.svg                   # Monogram icon
    ├── floral-corner-top.webp        # Embroidered corner bow and vine
    ├── floral-bottom-spray.webp      # Symmetrical rose and lace spray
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
