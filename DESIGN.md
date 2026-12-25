# DESIGN.md — Velvet Botanics

## 1. Discovery Context

- **Brand:** Velvet Botanics — Holistic Hair Salon, Facial Studio & Day Spa
- **Location:** 418 NW 11th Ave, Pearl District, Portland, OR 97209
- **Artifact Type:** Editorial luxury brand & appointment-request website
- **Audience:** Discerning local guests and visitors seeking unhurried botanical hair artistry, clinical-holistic facials, and restorative bodywork in an architectural sanctuary.
- **Primary Action:** Reserve a ritual (opens interactive Ritual Reservation Drawer with pre-filled service selection and instant client-side confirmation state).
- **Brand Adjectives:** Restorative, tactile, botanical, unhurried, refined.
- **Aesthetic Essence:** Travertine calm meets botanical apothecary.
- **Agency Signature:** Footer attribution (`Concept & Build by Creative Realm Designs · Customizable Template`) and fixed bottom-right pill (`Customizable Demo · Creative Realm Designs`).

## 2. Committed Aesthetic & Signature Move

- **Direction:** Warm architectural quiet luxury — airy travertine planes, delicate hairline dividers, generous negative space, crisp editorial photography, and disciplined typography. No purple/indigo/AI-slop gradients, no decorative glassmorphism, no floating orbs, no heavy drop shadows.
- **Signature Move:** The **Curated Ritual Ledger** — a tabbed botanical service menu (`Hair Styling`, `Botanical Color`, `Holistic Facials`, `Massage & Body`) rendered as an airy hairline-ruled editorial ledger with tabular duration/price alignment and direct one-click `"Reserve"` buttons that pre-populate the slide-over **Ritual Reservation Drawer**.

## 3. Typography System

Loaded via `next/font/google` with `display: 'swap'`:

- **Display / Editorial:** `Cormorant Garamond` (`400`, `500`, `600`, italic `400`) — used for hero headlines, section titles, pull quotes, and package titles.
- **Body / UI:** `DM Sans` (`400`, `500`, `600`, `700`) — used for navigation, descriptions, form labels, buttons, prices, and studio metadata.
- **Numeric Discipline:** `font-variant-numeric: tabular-nums` on all prices, durations, phone numbers, and hours.

### Modular Scale (Base 16px, Fluid Clamp for Display)

| Role | Size | Weight | Line Height | Tracking |
| --- | --- | --- | --- | --- |
| Display Hero | `clamp(2.75rem, 5.2vw, 4.75rem)` | 400 | 1.04 | `-0.02em` |
| Section H2 | `clamp(2rem, 3.4vw, 3.1rem)` | 400 | 1.1 | `-0.015em` |
| Card / Subhead H3 | `1.5rem` (24px) | 500 | 1.25 | `-0.01em` |
| Lead Body | `1.0625rem` (17px) | 400 | 1.65 | `0` |
| Body | `0.9375rem` (15px) | 400 | 1.6 | `0` |
| UI Label / Nav | `0.8125rem` (13px) | 500 | 1.3 | `0.02em` |

## 4. Color System (OKLCH + Hex, 60-30-10)

| Token | Hex | OKLCH | Role | Contrast Notes |
| --- | --- | --- | --- | --- |
| `--color-canvas` | `#F7F3EE` | `oklch(0.963 0.009 75)` | Primary page canvas (60%) | Warm travertine sand |
| `--color-surface` | `#FDFBF8` | `oklch(0.988 0.005 75)` | Elevated cards, drawer, inputs | Subtle tonal step above canvas |
| `--color-surface-linen` | `#EFE9E0` | `oklch(0.933 0.015 72)` | Alternating bands, subtle pills | Quiet grounding section contrast |
| `--color-ink` | `#23201B` | `oklch(0.244 0.013 78)` | Primary headlines & key text | > 13.5:1 on `#F7F3EE` (AAA) |
| `--color-ink-body` | `#3D3830` | `oklch(0.342 0.014 75)` | Body copy & descriptions | > 9.4:1 on `#F7F3EE` (AAA) |
| `--color-muted` | `#635B4F` | `oklch(0.474 0.019 72)` | Captions, metadata, secondary labels | > 5.7:1 on `#F7F3EE` (AA+) |
| `--color-border` | `#DFD7CB` | `oklch(0.878 0.018 75)` | Hairline structural dividers | 1px single-pixel rules |
| `--color-sage` | `#4D6654` | `oklch(0.483 0.042 152)` | Primary botanical accent & CTAs (10%) | ~6.0:1 with `#F7F3EE` text (AA+) |
| `--color-sage-deep` | `#3D5243` | `oklch(0.408 0.038 152)` | Primary button hover / pressed | ~7.9:1 with `#F7F3EE` text |
| `--color-sage-soft` | `#E8EDE8` | `oklch(0.935 0.012 148)` | Active tab tint & confirmation states | Soft botanical tint |
| `--color-champagne` | `#A88963` | `oklch(0.654 0.064 68)` | Decorative accents, thin rules, icons | Brushed metallic warmth |
| `--color-champagne-ink` | `#7A6040` | `oklch(0.502 0.061 68)` | Accessible bronze text on `#F7F3EE` | ~5.0:1 on `#F7F3EE` (AA) |
| `--color-sanctuary` | `#1E241F` | `oklch(0.251 0.014 148)` | Dark evening contrast band / footer pill | Deep olive-charcoal |
| `--color-error` | `#8F3428` | `oklch(0.453 0.118 28)` | Inline form validation errors | WCAG AA compliant |

## 5. Layout, Spacing & Elevation Rules

- **Base Unit:** 4px (`8px` / `16px` / `24px` / `32px` / `48px` / `72px` / `112px`).
- **Max Container Width:** `1280px` centered with `px-6 md:px-10 lg:px-12` responsive horizontal gutters.
- **Radius Strategy (max two primary tiers):**
  - `rounded-sm` (`2px`) for architectural photography plates and crisp editorial inputs/buttons.
  - `rounded-full` (`9999px`) strictly for small pills, status indicators, and the fixed demo badge.
- **Elevation Strategy:** Flat defined-edge architecture using `1px solid var(--color-border)` hairlines and subtle tonal surface shifts (`#F7F3EE` → `#FDFBF8` → `#EFE9E0`). No stacked hairline + drop shadow combos. Only the slide-over drawer uses a soft modal scrim (`rgba(35, 32, 27, 0.36)`).

## 6. Craft Layer Decisions

- **Navigation:** Sticky header (`72px`) with translucent travertine fill (`bg-[#F7F3EE]/92 backdrop-blur-md`), single-line navigation links, and a crisp `Reserve a Ritual` primary button. Mobile menu drawer below `md`.
- **Motion:** Ease-out `cubic-bezier(0.22, 1, 0.36, 1)`, durations `180ms–320ms`. Transform and opacity only. Strictly gated with `@media (prefers-reduced-motion: reduce)`.
- **Iconography:** Custom thin-stroke (`1.25px`) botanical and UI icons on a consistent `24×24` viewBox in `src/components/Icons.tsx`.
- **Imagery:** Bespoke generated editorial photography saved locally under `public/images/` (`hero-sanctuary.png`, `ritual-hair.png`, `ritual-facial.png`, `ritual-body.png`) with consistent warm travertine/sage natural-light direction.
- **Accessibility (WCAG 2.2 AA):**
  - Visible keyboard focus outlines (`outline: 2px solid var(--color-sage); outline-offset: 2px;`).
  - Proper `aria-label`, `role="tablist"`, `role="tab"`, `aria-selected`, `aria-controls`, `role="dialog"`, `aria-modal="true"`, Escape-to-close on drawer.
  - All form inputs have explicit `<label htmlFor>` elements, inline validation errors, and preserved user input.
  - Minimum 40px–48px touch targets on buttons and interactive controls.
  - Color never used as the sole indicator of state.

## 7. Slop-Audit Summary

- [x] Zero leftover boilerplate copy ("Next.js Boilerplate", "ixartz", Clerk/Sponsor links).
- [x] Zero purple/indigo/AI-slop gradients or neon glows.
- [x] Distinctive font pairing (`Cormorant Garamond` + `DM Sans`), no Inter/Roboto/Arial default.
- [x] High-contrast WCAG 2.2 AA verified palette authored in OKLCH + hex.
- [x] Interactive service menu tabs, stylist showcase, gift card / package selector, and full client-side appointment request drawer with confirmation state.
- [x] Respects `prefers-reduced-motion`.
- [x] Agency footer credit & bottom-right fixed pill present.
- [x] `LICENSE` preserved untouched.
