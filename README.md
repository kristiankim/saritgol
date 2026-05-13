# Sa Rit Gol — 싸릿골

Marketing homepage for **Sa Rit Gol** (싸릿골), a Korean restaurant in Fort Lee, NJ. Built with Astro and React.

## Stack

- [Astro](https://astro.build) — static site framework, server-renders all non-interactive sections
- [React](https://react.dev) — used as islands for interactive components only (menu tabs, reservation form, reviews carousel)
- [Tailwind CSS v4](https://tailwindcss.com) — utility base; brand tokens are CSS custom properties
- TypeScript throughout

## Project Structure

```
src/
├── components/
│   ├── SiteHeader.astro      # Sticky nav + mobile drawer (vanilla JS)
│   ├── Hero.astro            # Full-bleed hero, desktop + mobile variants
│   ├── InfoBar.astro         # Address / phone / hours quick bar
│   ├── Intro.astro           # Story section
│   ├── MenuSection.tsx       # Tabbed menu — React island
│   ├── ReservationForm.tsx   # Booking form with validation — React island
│   ├── ReviewsCarousel.tsx   # Auto-advancing reviews — React island
│   ├── Visit.astro           # Hours + stylized SVG map
│   └── Footer.astro          # Four-column footer
├── data/
│   ├── menu.ts               # All menu categories and items
│   └── reviews.ts            # Featured guest reviews
├── layouts/
│   └── Layout.astro          # HTML shell, font imports, global meta
├── pages/
│   └── index.astro           # Page composition
└── styles/
    └── global.css            # CSS custom property tokens, base styles
```

## Design Tokens

Defined as CSS custom properties in `src/styles/global.css`:

| Token | Value | Usage |
| --- | --- | --- |
| `--soy` | `#3A2720` | Primary brand brown — header, reservation section |
| `--ink` | `#171411` | Near-black — info bar, visit section, body text |
| `--paper` | `#F4EAD7` | Warm cream — page background, text on dark |
| `--gochu` | `#B6422E` | Gochujang red — primary CTA, active states |
| `--perilla` | `#41513B` | Perilla green — house favorite tag |
| `--sesame` | `#C08A3B` | Toasted sesame gold — eyebrows, stars, accents |
| `--rice` | `#FFF7E8` | Off-white — menu section background |

## Typography

- **Fraunces** — display serif, all marketing headlines
- **Inter** — UI sans, body text, buttons, nav, form labels
- **Noto Serif KR** — Korean wordmark and dish names

## Getting Started

```sh
npm install
npm run dev       # http://localhost:4321
```

## Commands

| Command | Action |
| --- | --- |
| `npm run dev` | Start dev server at `localhost:4321` |
| `npm run build` | Build for production to `./dist/` |
| `npm run preview` | Preview production build locally |
| `npm run astro check` | Type-check `.astro` files |

## Updating Content

**Menu items** — edit `src/data/menu.ts`. Each item has `ko` (Korean), `ro` (romanization), `desc`, `price`, and an optional `tag`.

**Reviews** — edit `src/data/reviews.ts`.

**Hours / address / phone** — referenced in `InfoBar.astro`, `Visit.astro`, `Footer.astro`, and `ReservationForm.tsx`. Search for `944-1201` to find all occurrences.

## Production Checklist

Before going live, see the [Site Audit & Launch Checklist](https://www.notion.so/35d8e97f8c068120b435c8d9ae39bb72) in Notion for the full list. Key items:

- Replace Unsplash placeholder photos with real restaurant photography
- Wire reservation form to a booking backend (OpenTable / Resy / Tock)
- Add `schema.org/Restaurant` structured data
- Subset Noto Serif KR to reduce font weight
- Lighthouse score > 90 on all four metrics
- Deploy to Vercel or Netlify
