# WorkNest — Modern Coworking Space Website

**Tagline:** *Find Your Space. Build Your Future.*

WorkNest is a responsive, commercial-grade coworking space showcase built with semantic HTML5, modern CSS3, and modular Vanilla JavaScript. Visitors can explore the workspace, review core facilities, compare membership plans side-by-side, and submit an accessible, client-side validated enquiry form without any backend or external dependencies.

---

## Project Structure

```text
coworking space/
├── .gitignore
├── index.html                   # Semantic HTML5 structure (3 primary business sections)
├── style.css                    # Navy, white, grey & gold design system + responsive layouts
├── script.js                    # Navigation, plan selection sync & client-side form validation
├── README.md                    # Project overview, setup, features & verification guide
├── IMPLEMENTATION_NOTES.md      # Architecture, UI/UX, accessibility & validation decisions
├── PRESENTATION_OUTLINE.md      # 7-slide technical evaluation presentation outline
└── assets/
    ├── images/
    │   ├── hero-office.jpg
    │   ├── workspace-lounge.jpg
    │   └── private-cabin.jpg
    └── screenshots/
        ├── desktop-home.png
        ├── desktop-services.png
        ├── desktop-contact.png
        ├── desktop-full.png
        ├── tablet-full.png
        ├── mobile-home.png
        └── mobile-full.png
```

---

## Key Features

### 1. Home / Hero (`#home`)
- Sticky header with WorkNest branding, tagline, active-section tracking, and mobile hamburger drawer.
- Full-bleed coworking hero image with high-contrast directional overlay.
- Headline (`"Work Better. Grow Together."`), primary CTA (`Explore Workspace`), secondary CTA (`Contact Us`), and trust indicators (`Flexible Plans`, `High-Speed Wi-Fi`, `24/7 Access`).

### 2. Services & Desk Plans (`#services`)
- **Workspace Gallery:** Visual highlights of the Collaborative Lounge & Café Bar and Dedicated Desks & Private Cabins.
- **Facilities Grid (6 core amenities):** High-Speed Wi-Fi, Meeting Rooms, Comfortable Seating, Printing Facilities, Coffee & Refreshments, and 24/7 Access.
- **Desk Membership Cards:**
  - **Hot Desk** (`₹199/day`) — Flexible seating, High-speed Wi-Fi, Common workspace, Coffee access.
  - **Dedicated Desk** (`₹3,999/month`, **Recommended**) — Personal dedicated desk, High-speed Wi-Fi, Personal locker, Meeting room access.
  - **Private Cabin** (`₹9,999/month`) — Private workspace, Premium office facilities, Meeting room access, Dedicated storage.
- **One-Click Plan Sync:** Clicking any `"Choose Plan"` button auto-selects that plan in the enquiry form, highlights the card, smoothly scrolls to `#contact`, and moves keyboard focus to the form.
- **Responsive Comparison Table:** Compares Pricing, Seating Type, Wi-Fi, Locker Availability, Meeting Room Access, and Private Workspace—rendering as a full table on tablet/desktop (`>= 720px`) and stacked feature cards on mobile (`< 720px`) with zero horizontal overflow.

### 3. Contact & Enquiry (`#contact`)
- Fictional coworking studio location, operating hours, and demo privacy notice.
- **Validated Enquiry Form (No Backend / No Page Reload):**
  - Mandatory validation for Full Name, Email Address, Indian Mobile Number (`+91` / `91` / `0` + 10 digits starting `6–9`), Desk Plan, Number of People (`1–100`), and Message (`>= 10` characters).
  - Accessible `aria-invalid`, `aria-describedby` error messages, focus on first invalid field, and a live `role="status"` confirmation banner on valid submission.

---

## Technology Stack

- **HTML5:** Semantic landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`), skip link, accessible form labeling.
- **CSS3:** CSS Custom Properties, Flexbox, CSS Grid, responsive media queries (`360px`, `768px`, `1280px`), `@media (prefers-reduced-motion: reduce)`.
- **Vanilla JavaScript (ES6+):** DOM event delegation, `IntersectionObserver` scroll spy, regex/integer form validation, XSS-safe DOM updates (`textContent`).

---

## How to Run Locally

Because WorkNest is a pure static frontend project, no build tools or package installation are required:

### Option 1: Open directly in a browser
Double-click `index.html` (or open it via your browser's **File → Open File** menu).

### Option 2: Run with a local static server (recommended)
```powershell
# Using Python 3
python -m http.server 8080

# Or using Node.js
npx serve .
```
Then open `http://localhost:8080` in your browser.

---

## Browser & Responsive Verification

Verified in headless Chromium at **360px (Mobile)**, **768px (Tablet)**, and **1280px (Desktop)** with zero console errors and zero horizontal overflow. Screenshots are available in `assets/screenshots/`.
