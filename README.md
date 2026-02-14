# ElectroMaster – Premium Multilingual Service Template

A professional, multi-page HTML/CSS/JavaScript template built for **service providers** and **technical businesses**. Fully bilingual (Arabic RTL & English LTR), responsive, and ready to customize for electricians, contractors, repair shops, and similar industries.

---

## Description

**ElectroMaster** is a production-ready, multi-page website template designed for companies that offer technical or trade services (electrical, solar, maintenance, etc.). It provides:

- **Four main pages**: Home, Services, Portfolio, and Contact
- **Full bilingual support**: Arabic (RTL) and English (LTR) with a persistent language switcher
- **Modern, clean design** with a deep blue and amber color scheme, smooth animations, and a mobile-first layout
- **No frameworks** — vanilla HTML5, CSS3, and JavaScript for easy hosting and customization

Ideal for GitHub showcases, marketplaces like **Picalica**, or as a starting point for client projects.

---

## Key Features

- **Fully responsive design (mobile-first)** — Sticky navbar with hamburger menu on small screens; grids and sections stack cleanly with no horizontal scroll
- **Multilingual support (Arabic RTL & English LTR)** — Language preference saved in `localStorage`; all copy and meta tags switch via `data-i18n` and a single `script.js` dictionary
- **Clean & documented code** — Section comments in every HTML file; CSS organized into Global, Header, Sections, and Footer blocks for quick navigation
- **Modern UI/UX** — Scroll-reveal animations, page fade-in on load, floating WhatsApp button, Back-to-Top after 400px scroll, and professional form styling
- **Built-in Contact & Portfolio sections** — Contact form with validation; portfolio gallery with categories (e.g. Residential, Industrial, Solar) and hover overlays
- **Performance-friendly** — Lazy-loaded images, minimal dependencies, and lightweight vanilla JS

---

## Technologies Used

| Technology   | Use |
|-------------|-----|
| **HTML5**   | Semantic structure, `data-*` attributes for i18n and nav state |
| **CSS3**    | Custom properties, Grid/Flexbox, transitions, RTL/LTR support |
| **JavaScript (Vanilla)** | i18n, active nav link, scroll reveal, hamburger, form validation, Back-to-Top |
| **Font Awesome 6** | Icons (navbar, services, footer, WhatsApp, globe) |
| **Google Fonts**   | Poppins (English), Noto Kufi Arabic (Arabic) |

---

## Installation / How to Use

1. **Download or clone** the project (e.g. from GitHub or a marketplace).
2. **Open the folder** in your editor. You should see:
   - `index.html`, `services.html`, `portfolio.html`, `contact.html`
   - `css/style.css`
   - `js/script.js`
   - `images/` (place your hero and service images here)
3. **Run locally** (optional):
   - Use a simple local server (e.g. Live Server in VS Code, or `npx serve .`) so links and assets load correctly.
   - Or open `index.html` directly in a browser; in-page links will work for same-folder HTML files.
4. **Deploy** to any static host (GitHub Pages, Netlify, Vercel, or your own server) by uploading the project folder. No build step required.

---

## Customization Guide

### Change the brand name

- In **`js/script.js`**, search for the `translations` object. Replace every `'[Brand Name]'` (and optional `'[BRAND]'`) with your actual brand name in both the `ar` and `en` objects.
- Update **meta description** and **keywords** in each HTML `<head>` if you use different titles per page (or keep the shared placeholder until you finalize copy).

### Add or replace images

- **Hero (home page)**  
  - File: `images/hero.jpg`  
  - Referenced in `css/style.css` (`.hero` background). Replace the file or update the path.

- **Services page**  
  - Files: `images/regulators.jpg`, `images/batteries.jpg`, `images/circuit.jpg`, `images/home.jpg`, `images/home_elec.jpg`, `images/solar.jpg`, `images/motor.jpg`  
  - Used in `services.html`. Add your own images to `images/` and keep the same names, or edit the `src` attributes in `services.html`.

- **Portfolio**  
  - In `portfolio.html`, replace the placeholder image URLs (e.g. `https://placehold.co/...`) with your own image paths. You can use local files in an `images/portfolio/` folder and reference them like `images/portfolio/project-1.jpg`.

### Update contact links

- **WhatsApp**: Replace `https://wa.me/0000000000` with your number (e.g. `https://wa.me/96179180506`) in all HTML files where the floating button or WhatsApp CTAs appear.
- **Footer / contact page**: Replace `#` placeholders for Facebook, Instagram, LinkedIn, and phone/address with your real links and text (or update the i18n strings in `script.js` for address/phone).

### Add more languages

- In `script.js`, duplicate one of the existing language objects (e.g. `en`) inside `translations`, name it (e.g. `fr`), and translate all keys. Then extend the language switcher logic to support the new code and set `dir`/`lang` accordingly (e.g. `ltr` for French).

---

## Project Structure

```
├── index.html          # Home: hero, services overview, repair banner, footer
├── services.html       # Full services list with images and descriptions
├── portfolio.html      # Gallery by category (Residential, Industrial, Solar)
├── contact.html        # Contact form and info
├── css/
│   └── style.css       # All styles (global, header, sections, footer, responsive)
├── js/
│   └── script.js       # i18n, nav state, scroll reveal, forms, Back-to-Top
├── images/             # Hero and service images (add your own)
└── README.md           # This file
```

---

## Author

**[Your Name]**  
Placeholder — replace with your name, link to your profile, or company.

---

## License

This template is provided as-is. Check the repository or marketplace listing for license terms (e.g. single project use, commercial use, or attribution requirements).
