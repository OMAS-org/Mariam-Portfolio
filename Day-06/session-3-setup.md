# Mariam Portfolio — Day 6, Session 3 Setup & Verification

**Date:** 2026-12-29  
**Stage:** Production scaffold, reusable skill, multi-agent configuration, and deployment prep (no deployment, no commit)

---

## 1. Production Scaffold

Separate from the preserved design prototype (`design-preview.html`, `css/design-preview.css`, `js/design-preview.js`):

- **HTML:** [../index.html](../index.html) — semantic shell, skip link, strict CSP meta tag, single `<h1>`, native `<dialog>` intro & project detail, native `<details>` mobile nav, `<template id="project-card-template">`, polite `role="status"` region.
- **CSS (loads [../css/tokens.css](../css/tokens.css) unchanged; zero duplicated tokens):**
  - `css/base.css`
  - `css/layout.css`
  - `css/components.css`
  - `css/responsive.css`
  - `css/utilities.css`
- **JavaScript (native ES modules, no build step, no `innerHTML`):**
  - `js/main.js` — application initialization
  - `js/controllers/intro.js` — modal intro cover with `Escape`/skip & reduced-motion bypass
  - `js/controllers/navigation.js` — mobile disclosure drawer with `inert` background locking
  - `js/controllers/theme.js` — light/dark preference + `theme-color` meta sync
  - `js/controllers/background.js` — DPR-reset-safe hairline-tick `margin-field` canvas
  - `js/controllers/scroll-reveal.js` — compact header, wide-screen margin rail, active nav, back-to-top
  - `js/projects.js` — fetches & validates `data/projects.json` with honest empty/error states
  - `js/components/project-card.js` — pure DOM factory (`featured`, `standard`, `archive` variants) with URL validation
- **Data:** `data/projects.json` (`{ "projects": [] }` — zero fabricated entries).
- **Preview config:** `netlify.toml` (static publish `.`, empty build command, strict security headers).

---

## 2. Reusable `project-card` Skill

- **Locations (byte-identical):**
  - `.opencode/skills/project-card/SKILL.md`
  - `.agents/skills/project-card/SKILL.md`
- **SHA-256:** `8ACD3CA5A7023DAE3E46CCEC93E471FE9EB8AC6808F8055714AE49F5A452D579`
- **Usage:** Load whenever adding, updating, styling, or reviewing `data/projects.json`, `#project-card-template`, `js/projects.js`, `js/components/project-card.js`, or `.project-entry*`. Enforces required/optional fields, image alt text, technology tags, strict URL validation (`https:`, `mailto:`, relative paths), `featured`/`standard`/`archive` variations, honest empty/error states, design tokens, and WCAG 2.2 AA rules.

---

## 3. Multi-Agent Configuration (Verified via `opencode v2.7.0`)

Verified with `opencode --standalone debug agents` in `D:\Mariam-Portfolio`:

| Agent | File | Mode | Allowed Tools | Denied Tools |
|---|---|---|---|---|
| `lead-builder` | `.opencode/agents/lead-builder.md` | `subagent` | `read`, `glob`, `grep`, `edit`, `shell` | default `*`, `browser`, `skill:browser` |
| `slop-a11y-auditor` | `.opencode/agents/slop-a11y-auditor.md` | `subagent` | `read`, `glob`, `grep` | default `*`, `edit`, `shell`, `write`, `browser`, `skill:browser` |

`slop-a11y-auditor` is strictly read-only and must report findings with `path:line` references without editing files.

---

## 4. Netlify MCP & Deployment Prep

- **Plugin status:** `antigravity-plugins-partners/plugin/netlify` is now **installed** (skills including `netlify-config` and `netlify-deploy` are available). No account sign-in was declared by the plugin.
- **CLI status:** `netlify` CLI is not installed on `PATH`.
- **Prepared locally:** `netlify.toml` (includes `"$schema" = "https://open-api.netlify.com/netlify.schema.json"`, static publish root `.`, empty build command, security headers matching `Day-06/architecture-plan.md`).
- **Not deployed:** No preview or production deployment was run.

---

## 5. Quality Gates (Executed Results)

| Check | Result | Evidence |
|---|---|---|
| Duplicate CSS tokens outside `css/tokens.css` | PASS | `0` custom property definitions outside `css/tokens.css` |
| Skill copy sync (`.opencode` vs `.agents`) | PASS | Identical SHA-256 hash |
| Safety scan (`innerHTML`, emails, external URLs) | PASS | `0` emails, `0` external URLs, `0` `innerHTML` calls (only SVG `xmlns` and comments) |
| Production `index.html` (headless Chrome over HTTP) | PASS | `0` console errors, `0` page errors, `0` failed requests; `overflowX: false` at `1440px` and `320px`; `#project-status` displays honest empty message |
| Prototype `design-preview.html` (headless Chrome over HTTP) | PASS | `0` console errors, `0` page errors, `0` failed requests; `overflowX: false` at `1440px` and `320px` |
| OpenCode agent permission resolution | PASS | Both agents discovered; `slop-a11y-auditor` explicitly denies `edit`, `shell`, `browser` |
