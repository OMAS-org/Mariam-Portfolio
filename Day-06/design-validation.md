# Mariam Portfolio — Design Validation Report

**Date:** 2026-12-29  
**Target:** [../design-preview.html](../design-preview.html) (non-production Session 2 coded prototype)  
**Environment:** Headless Google Chrome driven over Chrome DevTools Protocol (CDP) via Node.js v24.12.0, served locally over `http://127.0.0.1` (ephemeral port). Zero external dependencies installed.

> **Important distinction:** Browser tests below were executed on **Mariam's local prototype** (`design-preview.html`). The original reference portfolio (`https://engomarabd-elaziz.github.io/My-Portofolio/`) was inspected at the source level only — not visually rendered in a browser. See [reference-portfolio-analysis.md](reference-portfolio-analysis.md).

---

## 1. Runtime Health

| Check | Result | Evidence |
|---|---|---|
| Console errors | PASS | `0` console error messages |
| Uncaught page exceptions | PASS | `0` runtime exceptions |
| Failed network requests | PASS | `0` failed requests (zero external CDNs, fonts, or scripts) |

---

## 2. Responsive Breakpoint Matrix (7 Required Widths)

| Viewport | `scrollWidth` / `clientWidth` | Horizontal Overflow | `h1` Computed Size | `body` Computed Size | Header Height | Active Nav Mode |
|---:|---:|---|---:|---:|---:|---|
| `320px` | `320 / 320` | PASS (none) | `56px` | `17px` | `73px` | Mobile `<details>` |
| `360px` | `360 / 360` | PASS (none) | `56px` | `17px` | `73px` | Mobile `<details>` |
| `390px` | `390 / 390` | PASS (none) | `56px` | `17px` | `73px` | Mobile `<details>` |
| `430px` | `430 / 430` | PASS (none) | `58.05px` | `17px` | `73px` | Mobile `<details>` |
| `768px` | `753 / 753` | PASS (none) | `101.66px` | `17px` | `73px` | Mobile `<details>` |
| `1024px` | `1009 / 1009` | PASS (none) | `136.22px` | `17px` | `73px` | Desktop inline nav |
| `1440px` | `1425 / 1425` | PASS (none) | `160px` | `17px` | `73px` | Desktop inline nav (+ margin rail on scroll) |

*Note on `getBoundingClientRect()` probe:* When the native `<details id="mobile-nav">` is **closed**, hidden children inside the closed disclosure slot still reported bounding boxes right of `window.innerWidth` in our DOM probe, even though actual document scrolling had **zero** horizontal overflow (`scrollWidth === clientWidth` at all 7 widths).

---

## 3. Interaction & Keyboard Verification

| Flow | Result | Observed Evidence |
|---|---|---|
| Intro modal opens on first load (motion allowed) | PASS | `<dialog id="intro">` opened (`open: true`), focus landed on `#intro-open`, `Skip intro` button present |
| Intro dismisses via `Skip intro` | PASS | After click + exit transition, `intro.open === false` and `.intro-lock` removed from `<html>` |
| Mobile nav disclosure (`390×844`) | PASS | Opening set `open: true`, `aria-expanded="true"`, `menu-lock` class on `<html>`, and `inert` on `#main-content` |
| Mobile nav closes on `Escape` | PASS | `open: false`, `menu-lock` removed |
| Project detail modal | PASS | Clicking specimen trigger opened `<dialog id="project-detail">` with kicker `"Featured specimen · 01"`; close button returned `open: false` |
| Theme toggle (`light` → `dark`) | PASS | `data-theme` updated to `"dark"`, button `aria-label` updated to `"Switch to light theme"` |
| Skip link focusability | PASS | `.skip-link` received focus programmatically (`outlineWidth: 3px`); visual transform moves into viewport on `:focus` |

---

## 4. Touch Target Verification

- **Desktop (`1024px`, `1440px`):** `0` interactive targets below `44×44px`.
- **Mobile / tablet (`320px`–`768px`):** Visible primary controls (`brand-link`, `theme-toggle`, `mobile-menu-toggle`, `Replay intro`, `Pause field`, CTA buttons, `back-to-top`) are `>= 44×44px` (`--tap-target: 2.75rem`).
- **Probe note (minor):** Inside the closed mobile `<details>` menu, links measured narrow layout widths (`4–11px`) because the panel was collapsed/hidden; the open drawer displays full-width `56px`-tall rows (`min-height: 3.5rem`). `Switch to light theme` inside the closed drawer measured `44 × 68px` (rounded at the `44px` boundary). When auditing the live open mobile drawer in a future pass, verify `padding-inline` keeps every control comfortably `>= 44px` wide.

---

## 5. Color Contrast (WCAG 2.2 AA)

Computed directly from resolved CSS custom properties in [../css/tokens.css](../css/tokens.css):

| Token Pair | Light Ratio | Dark Ratio | Requirement | Status |
|---|---:|---:|---:|---|
| `--color-ink` / `--color-paper` | `15.12:1` | `15.25:1` | ≥ `4.5:1` | PASS |
| `--color-ink` / `--color-paper-raised` | `16.34:1` | `13.89:1` | ≥ `4.5:1` | PASS |
| `--color-ink-soft` / `--color-paper` | `9.36:1` | `10.69:1` | ≥ `4.5:1` | PASS |
| `--color-muted` / `--color-paper` | `5.46:1` | `6.68:1` | ≥ `4.5:1` | PASS |
| `--color-muted` / `--color-paper-raised` | `5.90:1` | `6.08:1` | ≥ `4.5:1` | PASS |
| `--color-muted` / `--color-paper-sunk` | `4.87:1` | `7.06:1` | ≥ `4.5:1` | PASS |
| `--color-accent` / `--color-paper` | `5.52:1` | `6.30:1` | ≥ `4.5:1` | PASS |
| `--color-accent` / `--color-paper-raised` | `5.96:1` | `5.74:1` | ≥ `4.5:1` | PASS |
| `--color-accent-contrast` / `--color-accent` | `6.00:1` | `6.33:1` | ≥ `4.5:1` | PASS |
| `--color-secondary` / `--color-paper` | `6.71:1` | `8.58:1` | ≥ `4.5:1` | PASS |
| `--color-focus` / `--color-paper` | `4.42:1` | `3.60:1` | ≥ `3.0:1` (non-text) | PASS |
| `--color-focus` / `--color-paper-raised` | `4.78:1` | `3.28:1` | ≥ `3.0:1` (non-text) | PASS |

---

## 6. Reduced Motion (`prefers-reduced-motion: reduce`)

Tested with CDP `Emulation.setEmulatedMedia`:

| Check | Result | Observed Evidence |
|---|---|---|
| Intro does not auto-open | PASS | `introOpen: false` |
| Background field disabled / static | PASS | Button text `"Field static"`, `disabled: true` |
| Hero typewriter static | PASS | Displays `"Computer Science student"` without cycling |

---

## 7. Visual Inspection Notes (Screenshots Captured in Scratch)

Screenshots inspected for `1440px` intro, `1440px` light hero, `1440px` dark Projects (scrolled with left margin index rail active), `390px` light hero, and `390px` open mobile nav sheet:

- Intro cover centers the folded-folio mark cleanly above the serif `"Mariam"` title with clear `Open the index` and `Skip intro` actions.
- Desktop light hero shows balanced asymmetric split, readable serif/sans/mono hierarchy, crisp graph-paper grid, and subtle terracotta-accented `margin-field` ticks.
- Desktop dark Projects view cleanly switches to the left margin index rail while hiding the inline top nav links, keeping high contrast and crisp dashed pending controls.
- Mobile `390px` hero stacks cleanly with no horizontal clipping.
- **Observation for future portrait photo:** In the hero placeholder plate, the tilted folio slip `"FCAI · CAIRO UNIVERSITY"` overlaps the center of the placeholder mark. When Mariam supplies a real portrait image, position slips along the outer frame corners so they do not cover the subject.
- **Observation for mobile nav transition:** During the `300ms` `menuIn` fade-in animation, the underlying page briefly shows faintly behind the sheet until opacity reaches `1`. Keep background fully opaque once settled (already opaque by CSS token `--color-paper`).

---

## 8. Limitations & Remaining Checks

- **Real mobile devices / touch Safari / Firefox:** Not tested here; only headless Chromium desktop/mobile emulation was run.
- **200% browser zoom & screen reader pass (NVDA/VoiceOver):** Not tested in this automated pass; recommended before production release.
- **No-JS render check:** Verified by CSS rules (`html:not(.js)`), not yet captured with JavaScript disabled in the browser.
- **Content verification:** All `[CONTENT NEEDED]` fields remain unresolved by design until Mariam supplies real content.
- **GitHub / Figma / Canva:** Figma MCP is not installed; Canva MCP is awaiting sign-in. Local coded prototype serves as the working style tile.


---

## 9. Revised Design Preview Validation (2026-12-29)

Executed in headless Google Chrome over CDP against local `http://127.0.0.1` serving the revised [../design-preview.html](../design-preview.html). Previous validation evidence above is preserved verbatim.

### Functional & Interaction Checks

| # | Check | Result | Observed Evidence |
|---:|---|---|---|
| 1 | Intro appears on every fresh load | PASS | `load1Intro.open === true` and `load2IntroReappears === true` after full page reload |
| 2 | No Skip or Replay buttons | PASS | `hasSkip: false`, `hasReplay: false` |
| 3 | Escape does not dismiss intro | PASS | `escapeBlocked: true` (`intro.open` stayed `true` after Escape key event) |
| 4 | Keyboard accessibility | PASS | `#intro-open` focused automatically on open; `Enter` dismissed intro, revealed `#navbar`, and moved focus to `#main-content` |
| 5 | Navbar morph behavior | PASS | Desktop scrolled to `#skills` triggered `verticalMode: true`, `animateDown: true` |
| 6 | Mobile navigation (`390×844`) | PASS | Opening button set `navOpen: true`, `linksShow: true`, `ariaExpanded: "true"`; `Escape` closed panel (`show: false`) |
| 7 | Skills carousel animations | PASS | All 3 tracks running (`scroll-carousel-left`, `scroll-carousel-right`, `scroll-carousel-left`) |
| 8 | Ambient background & toggle | PASS | `#ambient-canvas` sized `1440×900`; toggle switched `"Pause field"` → `"Resume field"` (`aria-pressed="true"`) |
| 9 | Custom cursor & scrollbar | PASS | `body.has-custom-cursor === true` on desktop fine pointer; `false` under reduced motion; custom WebKit/Firefox scrollbar active |
| 10 | Project cards (no detail dialog) | PASS | `hasProjectDetailDialog: false`; concise metadata + pending action slots only |
| 11 | GitHub CTA in Projects | PASS | `hasGithubCta: true` with placeholder URL note |
| 12 | Reduced-motion parity | PASS | Intro opened statically (`"Hello"`, `"Mariam Sayed"`, `"Open the portfolio"`); field button disabled (`"Field static"`); carousel animation `"none"` |
| 13 | Identity check | PASS | `"Mariam Sayed"` and `"Open to Internships"` present; zero `"Egyptian"` or age references in rendered text |
| 14 | Runtime health | PASS | `0` console errors, `0` page exceptions, `0` failed requests |

### Responsive Overflow Matrix (Revised Preview)

| Viewport | `scrollWidth / clientWidth` | Overflow | `h1` Size |
|---:|---:|---|---:|
| `320px` | `320 / 320` | PASS (none) | `45.6px` |
| `360px` | `360 / 360` | PASS (none) | `45.6px` |
| `390px` | `390 / 390` | PASS (none) | `45.6px` |
| `430px` | `430 / 430` | PASS (none) | `45.6px` |
| `768px` | `768 / 768` | PASS (none) | `72.96px` |
| `1024px` | `1014 / 1014` | PASS (none) | `97.28px` |
| `1440px` | `1430 / 1430` | PASS (none) | `100px` |

### Visual Inspection Notes (Revised Preview)

- Screenshots verified in scratch: `desktop-intro.png`, `desktop-hero.png`, `desktop-skills.png`, `desktop-projects.png`, `mobile-intro.png`, `mobile-hero.png`, `mobile-nav-open.png`.
- Fixed during review: mobile dropdown panel aligned flush right inside `#navbar` with opaque `--color-paper-raised` background; mobile `.preview-banner__inner` padded right (`4.75rem`) so the floating circular menu button no longer overlaps banner text; binary rain opacity boosted subtly for clearer Matrix feel.
- Known preview-only note: on desktop at scroll `0`, the fixed top pill navbar overlaps the center of the non-production `.preview-banner` bar (the banner will not exist in production).
