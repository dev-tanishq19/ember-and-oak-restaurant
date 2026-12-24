<div align="center">

# Ember & Oak

### Fine Dining Restaurant Website

*A premium, fully responsive single-page website for a fictional fine-dining restaurant — shaped by fire, smoke and oak.*

[![Live Demo](https://img.shields.io/badge/Live%20Demo-emberandoak-vercel?style=for-the-badge&labelColor=171613&color=c2a264)](https://ember-and-oak-restaurant-lime.vercel.app/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=white&labelColor=171613)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white&labelColor=171613)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=white&labelColor=171613)](https://tailwindcss.com/)

</div>

---

## Table of Contents

- [Project Overview](#project-overview)
- [Screenshots](#screenshots)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Installation](#installation)
- [How to Run Locally](#how-to-run-locally)
- [Project Structure](#project-structure)
- [License](#license)

---

## Project Overview

**Ember & Oak** is a premium restaurant website for a fictional fine-dining establishment. It embodies a **luxury editorial aesthetic** — dark charcoal, cream and warm gold — with cinematic food photography, elegant serif typography, and smooth, subtle animations.

The site is a single-page experience that walks the visitor through the restaurant's story, its seasonal menu, the dining room, guest voices, and a table reservation enquiry — all built with reusable components and accessible, maintainable code.

> **Note:** This is a front-end only project. The reservation form is a demo — submissions are validated on the client but not sent to a server. See [Features](#features) for details.

---

## Screenshots

_Screenshots of the live site will be added here._

| Desktop | Mobile |
| :---: | :---: |
| _[Placeholder: Hero section — desktop]_ | _[Placeholder: Hero section — mobile]_ |

<!-- Replace the placeholders above with actual screenshots, e.g.:
| ![Desktop](docs/screenshots/desktop.png) | ![Mobile](docs/screenshots/mobile.png) |
-->

---

## Features

### Sections

- **Navigation bar** — fixed, transparent-to-solid on scroll, with a full-screen mobile menu
- **Hero** — full-screen cinematic image with parallax and an animated scroll cue
- **About** — the restaurant's story with three core pillars (open fire, seasonal produce, hospitality)
- **Interactive Menu** — seasonal menu with live category filters (Starters / Mains / Desserts / Wine)
- **Gallery** — masonry-style photography grid with a full lightbox viewer
- **Testimonials** — auto-rotating guest reviews with pause-on-hover/focus
- **Reservation** — table enquiry form with client-side validation and a success state
- **Contact** — address, embedded map, opening hours and footer

### Design & Accessibility

- Luxury editorial palette (charcoal, cream, warm gold) with Playfair Display + Inter typography
- Subtle scroll-reveal animations that respect `prefers-reduced-motion`
- Fully responsive across mobile, tablet and desktop
- Keyboard-navigable: visible focus indicators, Escape-to-close dialogs, focus restoration in the lightbox, `aria-live` announcements for the carousel

### Backend-dependent

The following are front-end only and would require a backend in production:

| Feature | Current Behaviour | Backend Needed |
| --- | --- | --- |
| **Reservation form** | Validates and shows a success message; no data leaves the browser | A `POST /api/reservations` endpoint + email confirmation |

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| **UI** | [React 19](https://react.dev/) (function components + hooks) |
| **Build tool** | [Vite 8](https://vite.dev/) |
| **Styling** | [Tailwind CSS 4](https://tailwindcss.com/) (CSS-first config via `@theme`) |
| **Fonts** | Playfair Display (headings) · Inter (body) — Google Fonts |
| **Images** | Royalty-free photography from Unsplash |
| **Linting** | [oxlint](https://oxc.rs/) |

---

## Installation

Requires **Node.js 18+** and **npm**.

```bash
# Clone the repository
git clone https://github.com/your-username/ember-and-oak.git
cd ember-and-oak

# Install dependencies
npm install
```

---

## How to Run Locally

```bash
# Start the development server (http://localhost:5173)
npm run dev
```

Production build and preview:

```bash
# Create a production build in /dist
npm run build

# Preview the production build locally
npm run preview
```

Linting:

```bash
npm run lint
```

---

## Project Structure

```
ember-and-oak/
├── index.html                  # HTML entry, fonts & meta
├── vite.config.js              # Vite + Tailwind plugin config
├── package.json
└── src/
    ├── main.jsx                # React entry point
    ├── App.jsx                 # Composes all page sections
    ├── index.css               # Tailwind v4 theme + global styles
    ├── components/
    │   ├── Navbar.jsx          # Sticky nav + mobile menu
    │   ├── Hero.jsx            # Full-screen hero with parallax
    │   ├── About.jsx           # Story & pillars
    │   ├── Menu.jsx            # Interactive category filters
    │   ├── Gallery.jsx         # Photography grid + lightbox
    │   ├── Testimonials.jsx    # Auto-rotating carousel
    │   ├── Reservation.jsx     # Enquiry form + success state
    │   ├── Contact.jsx         # Address, map, opening hours
    │   ├── Footer.jsx          # Brand, nav, socials
    │   └── ui/
    │       ├── Reveal.jsx      # Scroll-reveal wrapper
    │       └── SectionHeading.jsx  # Editorial heading component
    └── data/
        ├── menu.js             # Menu items & categories
        ├── testimonials.js     # Guest reviews
        └── gallery.js          # Gallery images
```

---

## License

This project is a fictional demo built for portfolio purposes. All content, imagery and branding are illustrative. © 2026 Ember & Oak.

<div align="center">

---

**Crafted with fire, oak and patience.** 🔥

</div>
