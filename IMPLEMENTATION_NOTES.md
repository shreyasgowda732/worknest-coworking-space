# WorkNest — Implementation Notes

This document outlines the architectural, UI/UX, accessibility, and validation engineering decisions behind the **WorkNest** coworking space website.

---

## 1. Architecture & Separation of Concerns

The codebase is organized cleanly with zero runtime framework or build dependencies:

- `index.html` — Semantic HTML5 document structured strictly around three primary business sections (`#home`, `#services`, `#contact`) plus a sticky `<header>` and `<footer>`.
- `style.css` — CSS custom property design system (`:root` tokens), mobile-first responsive rules, and accessible focus/reduced-motion handling.
- `script.js` — Single IIFE-encapsulated Vanilla JavaScript module managing navigation, plan synchronization, and accessible form validation.
- `assets/images/` — Local optimized `.jpg` architectural photography for hero and workspace showcases.
- `assets/screenshots/` — Captured verification screenshots across desktop (`1280px`), tablet (`768px`), and mobile (`360px`) viewports.

---

## 2. UI/UX & Brand Design Decisions

- **Color Palette & Contrast:**
  - Deep Navy (`#0F1E36`) anchors navigation, featured plan emphasis, and contact details to convey corporate trust.
  - White (`#FFFFFF`) and Light Grey (`#F8FAFC` / `#F1F5F9`) keep service and comparison surfaces clean and scannable.
  - Gold (`#D4AF37` on dark surfaces; `#7D5B0A` on `#FBF6E8` light pill badges) adds warmth without sacrificing WCAG AA text contrast.
- **Featured Plan Hierarchy:**
  - The **Dedicated Desk (₹3,999/month)** card uses the inverse navy-and-gold treatment with a `"Recommended"` pill badge and subtle vertical elevation on desktop so visitors can immediately distinguish the flagship tier.
- **Zero-Clutter Imagery:**
  - Three cohesive interior photos (`hero-office.jpg`, `workspace-lounge.jpg`, `private-cabin.jpg`) establish real-world credibility. The hero uses a directional dark navy gradient overlay (`linear-gradient(105deg, ...)`) so white typography remains crisp over bright daylight photography.

---

## 3. Responsive Layout Strategy (`360px`, `768px`, `1280px`)

- **Navigation:**
  - `< 768px`: Collapses into a hamburger toggle (`#nav-toggle`) controlling a fixed full-width dropdown drawer (`#primary-navigation`). Closed menu items use `display: none` so they cannot trap keyboard focus or ghost over the hero.
  - `>= 768px`: Renders inline horizontal navigation links with `IntersectionObserver`-driven active state highlighting.
- **Responsive Comparison Table (Zero Horizontal Overflow):**
  - On `>= 720px`, the plan comparison renders as a standard semantic HTML `<table>` with column headers (`Hot Desk`, `Dedicated Desk`, `Private Cabin`).
  - On `< 720px` (including `360px` mobile), CSS transforms each `<tr>` into a self-contained feature card and injects each plan name via `td::before { content: attr(data-plan); }`. Every plan value stays visible vertically without forcing horizontal page scrolling (`scrollWidth <= innerWidth`).

---

## 4. Client-Side Form Validation & Security

All enquiry validation runs strictly in the browser inside `script.js` (`initFormValidation`):

- **Declarative Validator Map (`fieldValidators`):**
  - `fullName`: Required, trimmed length `>= 2`, Unicode letter/space/punctuation check (`^[\p{L}\s.'-]{2,80}$/u`).
  - `email`: Required, standard email syntax (`^[^\s@]+@[^\s@]+\.[^\s@]{2,}$`).
  - `phone`: Required, normalizes spaces/hyphens/parentheses and validates Indian mobile numbers (`^(?:\+?91|0)?[6-9]\d{9}$`), supporting `9876543210`, `09876543210`, and `+91 98765 43210`.
  - `deskPlan`: Required, verified against `Set(['Hot Desk', 'Dedicated Desk', 'Private Cabin'])`.
  - `peopleCount`: Required, strict integer check between `1` and `100`.
  - `message`: Required, minimum `10` trimmed characters.
- **User Experience & Safety:**
  - Empty or invalid submission calls `event.preventDefault()`, highlights invalid inputs (`.is-invalid` + `aria-invalid="true"`), populates `<p class="field-error">` elements linked via `aria-describedby`, and moves keyboard focus to the first invalid control.
  - Once marked invalid, inputs re-validate live on `input` / `change` so errors clear immediately upon correction.
  - Valid submission prevents page reload, resets the form, and injects a confirmation summary using `textContent` (preventing XSS) into a `role="status" aria-live="polite"` banner. No data is transmitted to any backend or external API.

---

## 5. Accessibility Highlights

- Skip-to-content link (`.skip-link`) visible on keyboard focus.
- Strict heading hierarchy (`h1` → `h2` → `h3` → `h4`) with no skipped levels.
- Explicit `<label for="...">` associations and `aria-required="true"` on all 6 form controls.
- High-visibility `3px solid #D4AF37` `:focus-visible` outlines across all interactive controls.
- Respects `@media (prefers-reduced-motion: reduce)` by disabling smooth-scroll animations and transitions when requested by the OS.
