# Shadecoded (React + Tailwind CSS)

[![React](https://img.shields.io/badge/React-19-404258?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-474E68?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-50577A?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-6B728E?style=for-the-badge)](https://opensource.org/licenses/MIT)

> Cross-brand foundation shade intelligence web application rebuilt from a static USERDES prototype into a modular React + Vite + Tailwind CSS application.

## Architecture

```text
shadecoded/
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/
│   │   └── swatches/              # Brand and foundation swatch images
│   ├── components/
│   │   ├── CommunitySection.jsx   # Session polls and controlled wear-test note form
│   │   ├── CompareOverlay.jsx     # Full-screen lighting visualizer, filterable matrix, and tray
│   │   ├── FaqSection.jsx         # Accordion reference answers
│   │   ├── Footer.jsx             # Brand summary, contact details, and social links
│   │   ├── Hero.jsx               # Editorial hero and interactive rotating shade dial
│   │   ├── IngredientChecker.jsx  # Searchable multi-select formula watchlist checker
│   │   ├── JournalSection.jsx     # Editorial guides and lightbox swatch gallery
│   │   ├── Navbar.jsx             # Sticky header, light/dark toggle, and mobile drawer
│   │   ├── RoutineBuilder.jsx     # Style-based routine ordering with toggleable steps
│   │   ├── ScanDialog.jsx         # Client-side canvas photo tone/undertone scanner
│   │   └── ShadeMatcher.jsx       # Four-step guided cross-brand foundation matcher
│   ├── data/
│   │   └── shadecodedData.js      # 15-row matrix, brands, skin types, styles, and watchlist
│   ├── App.jsx                    # Lifted state for lighting theme, scan handoff, and modals
│   ├── index.css                  # Tailwind v4 setup and theme CSS variables
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Key Interactive Features

- **Guided 4-Step Shade Matcher**: Step-by-step tone, undertone, skin type, and current-product flow matching across Maybelline, Fenty Beauty, L'Oréal Paris, MAC, and NARS.
- **Client-Side Photo Shade Scan**: Native `<dialog>` modal that samples uploaded image pixels on an HTML5 `<canvas>` locally in the browser and applies the detected tone/undertone directly into the matcher.
- **Full-Screen Compare & Lighting Engine**: Searchable foundation selector, 3 color-temperature presets (`5500K`, `2900K`, `4200K`), tone/undertone/brand filters across all 75 combinations, and a 6-slot drag-or-tap comparison tray.
- **Interactive Routine & Ingredient Tools**: Makeup-style step reorderer with toggleable steps and a searchable ingredient flag inspector.
- **Community Polls & Controlled Wear-Test Form**: Session polls starting from zero votes plus a validated controlled form for logging and filtering wear-test observations.
- **Light & Dark Theme Toggle**: Accessible dual-palette theme switching across all sections and overlays.

## Local Development

```bash
npm install
npm run dev
```

Build and lint:

```bash
npm run lint
npm run build
```
