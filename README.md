<div align="center">

<p>بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p>

<h1>Muhsina &amp; Aqheel Ahamed</h1>

<p><em>A red, white, and champagne-gold digital Nikah invitation.</em></p>

<p>
  <img alt="Date" src="https://img.shields.io/badge/Nikah-28%20December%202026-6B0F21?style=flat-square&labelColor=FAF4F3">
  <img alt="Time" src="https://img.shields.io/badge/Time-11%3A30%20AM%20IST-9E1B32?style=flat-square&labelColor=FAF4F3">
  <img alt="Hijri" src="https://img.shields.io/badge/Hijri-19%20Rajab%201448%20AH-C89B4B?style=flat-square&labelColor=FAF4F3">
  <img alt="Stack" src="https://img.shields.io/badge/Stack-HTML%20%C2%B7%20CSS%20%C2%B7%20JS-2A1015?style=flat-square&labelColor=FAF4F3">
</p>

<p>
  <strong>Monday, 28 December 2026</strong> &nbsp;·&nbsp; <strong>MKM Convention Centre, Aloor, Kerala</strong>
</p>

</div>

---

## Features

- **5-Act 3D Envelope Opening:** Tap the gold heart wax seal and watch the petals burst out, the top flap fold back to reveal a crimson damask liner, the letter slide clear of the pocket, and the whole scene dissolve into the invitation. Guests can also skip the intro or replay it from the footer.
- **Editorial Layout:** Combines double-bezel cards, a deep crimson *Surah Ar-Rum (30:21)* section, tilted keepsake couple cards with hover tilt, a wooden embroidery hoop for the wedding date, a framed postcard map, and scattered postage-stamp countdown tiles that flip on each tick.
- **Embroidered Floral Artwork:** Custom transparent WebP corner bows, rose sprays, a rotating wreath, and a vine divider made to sit cleanly on both ivory linen and deep crimson.
- **Subtle Motion & Music:** Drifting silk petals and gold motes react to scroll speed, paired with gentle parallax, a top scroll progress line, soft paper grain, and looping background audio (`song.mp3`) with fade-in/out and an equalizer toggle.
- **Guest Utilities:** Live IST countdown, embedded Google Map with directions, `.ics` calendar download, copy venue link, WhatsApp sharing, and Web Share API support.
- **Static & Accessible:** Plain HTML, CSS, and JavaScript with no build step. Responsive on phones and desktops, keyboard-friendly, and respectful of `prefers-reduced-motion`.

---

## Color Palette

Every color is defined in `:root` at the top of [`styles.css`](styles.css), so tweaking the shade of red takes one edit.

| Swatch | Name | Used For | Hex |
| :--- | :--- | :--- | :--- |
| ![#9E1B32](https://img.shields.io/badge/-%20-9E1B32?style=flat-square) | **Bridal Crimson** | Primary accents, script names, buttons | `#9E1B32` |
| ![#6B0F21](https://img.shields.io/badge/-%20-6B0F21?style=flat-square) | **Velvet Wine** | Envelope stage, verse band, footer | `#6B0F21` |
| ![#FFFDFB](https://img.shields.io/badge/-%20-FFFDFB?style=flat-square) | **Silk Ivory** | Letterpress cards and main stationery | `#FFFDFB` |
| ![#FAF4F3](https://img.shields.io/badge/-%20-FAF4F3?style=flat-square) | **Pearl Linen** | Soft outer paper background | `#FAF4F3` |
| ![#C89B4B](https://img.shields.io/badge/-%20-C89B4B?style=flat-square) | **Champagne Gold** | Wax seal, borders, hairline dividers | `#C89B4B` |
| ![#2A1015](https://img.shields.io/badge/-%20-2A1015?style=flat-square) | **Espresso Burgundy** | Body text with strong contrast | `#2A1015` |

---

## Event Details

| | |
| :--- | :--- |
| **Bride** | **Muhsina**, D/o Sidheek &amp; Safiya, Koppath House, Thrithala, Palakkad |
| **Groom** | **Aqheel Ahamed**, S/o Mr. Abdul Rahim &amp; Mrs. Zeenath, Thalappil House, Nilambur R.S, Malappuram |
| **Date &amp; Time** | Monday, 28 December 2026 *(19 Rajab 1448 AH)* at **11:30 AM IST** |
| **Venue** | [MKM Convention Centre, Aloor, Kerala](https://www.google.com/maps/search/?api=1&query=MKM%20Convention%20Centre%2C%20Aloor) |
| **Sharing Happiness** | Mufeeda &amp; Najeeha |

---

## Project Structure

```text
nikkah-invitation-muhsina/
├── index.html                        # Invitation markup and 5-act envelope stage
├── styles.css                        # Palette variables, editorial layout, animations
├── script.js                         # Envelope timing, petals, parallax, countdown, ICS, sharing
├── song.mp3                          # Looping background track
└── assets/
    ├── favicon.svg                   # Crimson and gold M&A monogram icon
    ├── floral-corner-top.webp        # Embroidered corner bow and crimson rose vine
    ├── floral-bottom-spray.webp      # Symmetrical rose and ivory lace spray
    ├── floral-wreath.webp            # Circular wreath for verse band and footer
    └── floral-divider.webp           # Horizontal vine divider
```

---

## Run Locally

No build tools or dependencies needed.

```bash
git clone https://github.com/Charminglance/nikkah-invitation-muhsina.git
cd nikkah-invitation-muhsina

python -m http.server 8000
```

Open `http://localhost:8000` in your browser.

---

## Customization

- **Colors:** Change the `:root` variables at the top of [`styles.css`](styles.css).
- **Countdown:** Update `NIKAH_UTC` in [`script.js`](script.js) (`Date.UTC(2026, 11, 28, 6, 0, 0)` equals 11:30 AM IST).
- **Music:** Swap [`song.mp3`](song.mp3) with any audio file of the same name.
- **Deploy:** Push `main` to **GitHub Pages**, **Vercel**, or **Netlify** with no build command.

---

<div align="center">

<p><em>بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ</em></p>
<p><sub>With love, from both families · 28 December 2026</sub></p>

</div>
