# Mariam Portfolio — Design System ("Working Index")

**Date:** 2026-12-29  
**Stage:** Day 6, Session 2 (design system and non-production coded preview)  
**Single source of truth for values:** [../css/tokens.css](../css/tokens.css)  
**Interactive coded prototype:** [../design-preview.html](../design-preview.html)

---

## 1. Visual Direction & Brand Identity

**"Working Index"** combines the structure and interactive polish of the reference portfolio with an independent editorial identity designed for Mariam:

- **Voice:** calm, authored, factual, dossier-like — warm graph-paper ground, deep ink typography, hairline rules, terracotta index accent, muted teal secondary/focus accent.
- **Original mark:** `#mark-mariam` — a folded folio sheet with three horizontal ruled lines and one terracotta dot, rendered as inline SVG using `currentColor` and `var(--color-accent)`. No game-controller motif, no external icon library.
- **Arabic glyph accent:** subtle single letter `م` (`lang="ar"`, `aria-hidden="true"`) on the portrait plate using system Arabic serif fallback (`--font-arabic`).
- **Confirmed identity only:** Full name `Mariam Sayed`, `Computer Science student at the Faculty of Computers and Artificial Intelligence, Cairo University`, and `Open to Internships`. Age and nationality are excluded from visible content. Every unconfirmed item remains `[CONTENT NEEDED]`.

### Experience Architecture (Revised Preview — Inherited vs. Adapted)

| Experience Element | Original Reference | Mariam Sayed Adaptation (Revised Preview) |
|---|---|---|
| Opening intro | SVG game controller drop-in, click-only `<div>` | Native `<dialog>` Matrix/binary rain curtain using Mariam's terracotta/teal/ink palette; `Hello`, `Mariam Sayed`, `Open the portfolio`; NO Skip button, NO Replay button, NO Escape dismissal; shown on every fresh load (no storage suppression); reduced-motion keeps static intro and opening interaction |
| Navigation | Fixed `800px` glass pill morphing over `2s` into right icon rail | Faithful recreation of the fixed floating glass pill (`800×70px`) morphing over `2s` (`navSequenceDown`/`navSequenceUp`) into the right vertical icon rail (`70×440px`) on `scrollY > 150`; mobile `60×60px` circular floating `<button>` expanding to `.nav-open` + opaque dropdown panel with `aria-expanded` & Escape close |
| Hero | Centered circular portrait + floating badges + typewriter | Asymmetric editorial split: `Open to Internships` badge, serif `"Mariam Sayed."`, reduced-motion-safe typewriter, placeholder LinkedIn/GitHub/Linktree links, `Explore Projects` + `Download CV` buttons, 4:5 portrait plate (`[CONTENT NEEDED]`) |
| Interactive background, cursor & scrollbar | Particle network + custom cursor + gradient scrollbar | Constellation + binary micro-glyph canvas (`ambient-canvas`) with pointer repulsion, fine-pointer custom cursor follower (native fallback on touch & reduced motion), terracotta-to-teal custom scrollbar (WebKit + Firefox), `Pause field` toggle |
| Theme switching | Dark default, `localStorage`, `34px` button | Light "Paper" default + dark theme, `localStorage` + `prefers-color-scheme`, `<meta name="theme-color">` sync, `40×40px` (`44px` mobile) pill toggle |
| About & Skills | Glass cards + dual infinite SVG marquee carousels | Confirmed-facts `<dl>` ledger (no age/nationality) + `[CONTENT NEEDED]` narrative card; 3 grouped continuous horizontal carousels (`scroll-left` / `scroll-right`) with hover/focus pause and reduced-motion static wrapped fallback; zero fabricated skills |
| Projects | Uniform card grid + hover overlays + custom modals | Preserves featured + 2-column grid + compact archive layout; image, title, concise metadata, and action slots (`Repository`, `Download`, `Live Demo`) shown only when real destinations exist; NO detail dialogs or long descriptions; **GitHub CTA** at end of Projects (placeholder URL) |
| Timeline | Vertical gradient rail + circular logo markers | Numbered editorial timeline (`.timeline__marker`, `.timeline__card`); included in production only if real roles/milestones are confirmed |
| Contact & Footer | 4-card grid + quote footer | Direct editorial contact ledger (`Email`, `GitHub`, `LinkedIn`, `Linktree`, `CV / résumé`), all pending `[CONTENT NEEDED]`; no fake form |
| Back to top | Fixed bottom-right button at `scrollY > 300` | Fixed `44×44px` circular button at `scrollY > 300`, respects `prefers-reduced-motion`, returns focus to `#brand-link` |

---

## 2. Color Tokens & Contrast

All palette tokens live in [../css/tokens.css](../css/tokens.css). Light theme is default (`:root`); dark theme activates via `:root[data-theme="dark"]`.

| Token | Light ("Paper") | Dark | Usage |
|---|---|---|---|
| `--color-paper` | `#f4efe5` | `#171512` | Page background, canvas backdrop |
| `--color-paper-raised` | `#fbf8f1` | `#211e1a` | Cards, panels, portrait frame |
| `--color-paper-sunk` | `#eae2d5` | `#100e0c` | Alternating section bands, hover fills |
| `--color-ink` | `#1d1a16` | `#f2eadc` | Primary headings and body text |
| `--color-ink-soft` | `#433d35` | `#cfc5b6` | Secondary prose, nav links |
| `--color-muted` | `#685f54` | `#a79b8a` | Captions, metadata, `[CONTENT NEEDED]` |
| `--color-rule` | `#d2c8b8` | `#3a342d` | Hairline dividers and section rules |
| `--color-rule-strong` | `#897b67` | `#756a5d` | Strong borders, dashed pending states |
| `--color-accent` | `#a63d2a` | `#e17c61` | Primary CTAs, active indicators, index numbers |
| `--color-accent-strong` | `#822c1d` | `#f0967d` | Primary CTA hover / pressed state |
| `--color-accent-contrast` | `#fff8f1` | `#1b1310` | Text on accent fill |
| `--color-secondary` | `#1f5c58` | `#83bdb2` | Secondary emphasis |
| `--color-focus` | `#0e7c72` | `#0e7c72` | `:focus-visible` `3px` outline (3px offset) |

All measured text pairs exceed **4.5:1** (WCAG 2.2 AA) and focus indicators exceed **3:1** non-text contrast in both themes. Exact ratios are recorded in [design-validation.md](design-validation.md).

---

## 3. Typography

Zero external font requests or CDNs. System stacks keep load time near zero while preserving an editorial serif / sans / monospace pairing. Self-hosted WOFF2 files can drop into the same token names later without changing component CSS.

| Role | Token | Stack |
|---|---|---|
| Display / headings | `--font-display` | `"Iowan Old Style", "Palatino Linotype", "Book Antiqua", Palatino, Georgia, "Times New Roman", serif` |
| Body / UI prose | `--font-body` | `"Segoe UI", system-ui, -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif` |
| Metadata / labels / controls | `--font-mono` | `ui-monospace, "SFMono-Regular", "Cascadia Mono", "Segoe UI Mono", Consolas, "Liberation Mono", monospace` |
| Arabic accent | `--font-arabic` | `"Noto Naskh Arabic", "Segoe UI", Tahoma, serif` |

Type scale tokens range from `--text-2xs` (`0.6875rem`) to `--text-display` (`clamp(3.5rem, 13.5vw, 10rem)`), with base body size `--text-base` (`1.0625rem` / `17px`).

---

## 4. Spacing, Layout & Sizing

- **Container:** `--container: 72rem` with fluid horizontal padding `--gutter: clamp(1rem, 4.5vw, 2.5rem)`.
- **Section rhythm:** `--space-section: clamp(3.75rem, 8vw, 8rem)`.
- **Reading measure:** `--measure: 64ch` (narrow: `44ch`).
- **Header:** `--header-h: 4.5rem` default, `--header-h-compact: 3.5rem` scrolled.
- **Minimum touch target:** `--tap-target: 2.75rem` (`44px`).
- **Breakpoints:** Mobile-first base styles (`320px+`). Key transitions occur at content thresholds: desktop nav at `60rem` (`960px`) and margin index rail at `90rem` (`1440px`).
- **Radii:** restrained square-to-subtle corners (`--radius-xs: 2px`, `--radius-sm: 4px`, `--radius-md: 8px`). Circles (`50%`) reserved for indicator dots and compact icon badges.

---

## 5. Motion & Progressive Enhancement

- **Durations:** `--dur-1: 120ms`, `--dur-2: 220ms`, `--dur-3: 360ms`, `--dur-4: 600ms`, `--dur-5: 900ms`, `--dur-intro: 1100ms`.
- **Easings:** `--ease-standard`, `--ease-out`, `--ease-in-out`, `--ease-curtain`.
- **No content hiding:** Nothing in the main document starts at `opacity: 0` waiting for an `IntersectionObserver`. Content renders immediately even with JavaScript disabled.
- **Reduced motion (`prefers-reduced-motion: reduce`):**
  - Intro dialog does **not** auto-open (replay stays available on demand).
  - `margin-field` canvas stops animating and renders a static frame; banner button changes to disabled `Field static`.
  - Hero typewriter displays the static phrase `Computer Science student`.
  - Smooth scroll switches to `auto`.
- **No-JS fallback:** `html:not(.js)` hides JS-only controls (theme toggle, intro replay, field toggle, detail dialog triggers). Core navigation, mobile `<details>` menu, and all confirmed text remain fully usable.

---

## 6. Layering (Z-Index Scale)

All stacking contexts come from tokens:

`--z-canvas (-1)` → `--z-base (0)` → `--z-content (1)` → `--z-sticky-cue (5)` → `--z-back-to-top (80)` → `--z-rail (90)` → `--z-header (100)` → `--z-drawer (200)` → `--z-drawer-toggle (210)` → `--z-skip (1100)` → `--z-intro (1200)`.

---

## 7. Production File Mapping (Planned, Not Yet Built)

When Session 3+ builds the production site:
- Reuse [../css/tokens.css](../css/tokens.css) unchanged.
- Split preview styles into `css/base.css`, `css/layout.css`, `css/components.css`, and `css/utilities.css`.
- Move preview-only style tile section (`#style-notes`), preview banner, and specimen banners out of production.
- Wire `data/projects.json` → `js/projects.js` → `js/components/project-card.js` using `<template>` and `textContent`.
- Keep all unconfirmed content omitted or pending until Mariam supplies and approves it.
