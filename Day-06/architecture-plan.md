# Mariam Portfolio — Architecture Plan

**Stage:** Day 6, Session 1 (proposed architecture; website not built yet)  
**Date:** 2026-12-29

## 1. Principles

- Static, framework-free, no build step: HTML + modern CSS + vanilla JavaScript modules.
- Mobile-first, accessible, fast, private, and maintainable by one person.
- Content and presentation stay separate; unknown content stays `[CONTENT NEEDED]`.
- Progressive enhancement: the page reads and navigates without JavaScript; scripts add project rendering and small conveniences.
- Single source of truth for project data; no duplicated fallback arrays.

## 2. Proposed Folder Structure

Directories below are scaffolded in Session 1 (with `.gitkeep` files). Website files marked *planned* are created in the build session.

```text
Mariam-Portfolio/
├── AGENTS.md
├── Day-06/
│   ├── project-brief.md
│   ├── architecture-plan.md
│   ├── plan-amendments.md
│   └── design-references.md
├── index.html                      # planned: semantic page shell
├── assets/
│   ├── fonts/                      # self-hosted WOFF2 files
│   ├── icons/                      # source SVGs / sprite
│   └── images/
│       └── projects/               # real project media only
├── css/
│   ├── tokens.css                  # design tokens (colors, type, space, motion)
│   ├── base.css                    # reset, typography, global element styles
│   ├── layout.css                  # page structure, sections, header/footer
│   ├── components.css              # navigation, project entries, buttons, states
│   └── utilities.css               # skip link, visually-hidden, small helpers
├── data/
│   └── projects.json               # single source of truth for projects
└── js/
    ├── main.js                     # entry point and small UI enhancements
    ├── projects.js                 # loads, validates, and renders project data
    └── components/
        └── project-card.js         # reusable project entry factory
```

## 3. Technical Architecture

- **Document:** one semantic `index.html` with landmarks (`header`, `nav`, `main`, `footer`) and four sections: Hero, About, Projects, Contact. No inline styles; no inline event handlers.
- **Styles:** plain CSS loaded in token → base → layout → components → utilities order. All design decisions come from custom properties in `css/tokens.css`. Low specificity, class-based selectors, no `!important` outside utilities.
- **Scripts:** native ES modules (`<script type="module" src="js/main.js">`), deferred by default, no globals. `main.js` wires small enhancements (for example copy-email with a text-selection fallback); `projects.js` owns data loading and rendering; `project-card.js` owns DOM construction.
- **Data flow:** static HTML shells hold section headings and honest fallback content → `projects.js` fetches `data/projects.json` once over HTTP(S) → validates shape → `createProjectCard()` clones the `<template>` in `index.html` and fills nodes with `textContent` → entries are appended to an ordered list. On empty data, invalid data, or fetch failure, the fallback message remains visible and an accessible status message explains the state. No sample projects are injected.
- **Local preview:** serve the folder over a local static server (for example `python -m http.server`) because `fetch()` of JSON is blocked on `file://`. The page still renders its static content if opened directly.
- **Paths and hosting:** relative URLs for CSS, JS, JSON, fonts, and images so the site works at a domain root or a GitHub Pages project subpath. No server-side code.
- **Assets:** self-hosted, subset WOFF2 fonts with `font-display: swap`; inline SVG icons marked decorative where appropriate; real images only, with fixed dimensions or `aspect-ratio` to prevent layout shift.

## 4. Responsive Strategy

- **Mobile-first:** base styles target 320px and up; breakpoints use `min-width` and are added only where content needs them (reference points around 40rem, 60rem, and 80rem).
- **Fluid type and space:** `clamp()` for display headings, body measure, and section spacing, all derived from tokens. Body measure stays roughly 60–70 characters.
- **Layout behavior:** Hero uses an asymmetric split on wide screens and a single column on small screens; metadata rails sit beside or above content; project entries become stacked blocks on mobile and two-column editorial rows on desktop; navigation wraps cleanly with no hamburger JavaScript.
- **Media and overflow:** images use `max-width: 100%; height: auto` with explicit `width`/`height` or `aspect-ratio`; code and long URLs wrap; no horizontal scrolling at 320px or 200% zoom.
- **Interaction:** hover styles are wrapped in `@media (hover: hover) and (pointer: fine)`; focus styles exist independently. Tap targets are at least 44x44 CSS pixels.
- **Test matrix:** 320px, 375px, 768px, 1024px, 1440px, plus 200% browser zoom and reflow.

## 5. Accessibility Strategy

Target: **WCAG 2.2 AA**.

- **Structure:** `<html lang="en">`, one `<h1>` ("Mariam"), section `<h2>` headings, logical heading order, landmark regions, and descriptive link text.
- **Navigation:** skip link to `main`; visible `:focus-visible` outline that meets contrast; anchor targets use `scroll-margin-top`; no keyboard traps; current-section styling does not rely on color alone.
- **Content:** text contrast at least 4.5:1 (3:1 for large text and UI boundaries); real alt text for meaningful images; empty alt for decorative graphics; `[CONTENT NEEDED]` markers remain text, never conveyed only through styling.
- **Motion:** only short CSS transitions on interactive states; wrapped in `prefers-reduced-motion: no-preference`; content is never hidden waiting for a script or intersection observer.
- **Resilience:** all core content reads without JavaScript; project loading, empty, and error messages use a polite live region; long content reflows at 320px and 200% zoom.
- **Verification:** automated checks (Lighthouse/axe) plus manual keyboard-only pass, focus-order review, zoom test, reduced-motion check, and screen-reader smoke check before release.

## 6. Performance and Security Considerations

**Performance**

- No framework, no third-party requests, no animation library. Budget goals for the initial page (excluding images/fonts): HTML + CSS + JS ≤ 100 KB uncompressed; CSS ≤ 30 KB.
- Targets on mobile: LCP < 2.5s, CLS < 0.1, INP < 200ms; Lighthouse Performance, Accessibility, Best Practices, and SEO ≥ 95 before launch.
- Preload only the primary font face; use `font-display: swap`; lazy-load below-the-fold project images with `loading="lazy"` and `decoding="async"`; always set dimensions/aspect ratio.
- Minimal JavaScript: project rendering and optional copy-email only.

**Security and privacy**

- Static hosting only; no secrets, API keys, analytics, or third-party embeds in the repository or page.
- Strict Content Security Policy compatible with no inline code: `default-src 'self'; img-src 'self' data:; style-src 'self'; script-src 'self'; font-src 'self'; connect-src 'self'; base-uri 'none'; object-src 'none'`. Apply via meta tag and, where the host supports it, response headers (`Content-Security-Policy`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` denying unused features).
- Never inject data with `innerHTML`; use `<template>`, `textContent`, and attribute assignment. Validate URLs to allow only `https:`, `mailto:`, and relative paths. External links include `rel="noopener noreferrer"`.
- No contact form initially. If a form is added later, it requires an approved endpoint, privacy review, server-side validation, and honest success/error states.
- Dependency-free repository; no package installation needed to view or deploy the site.

## 7. Reusable Project-Card Component Strategy (Vanilla JavaScript)

**Data contract — `data/projects.json`**

```json
{
  "projects": [
    {
      "id": "unique-slug",
      "title": "string",
      "summary": "string",
      "role": "string or null",
      "stack": ["string"],
      "status": "string or null",
      "image": { "src": "assets/images/projects/...", "alt": "string" },
      "links": [{ "label": "string", "url": "https://...", "type": "live|repo" }],
      "featured": true
    }
  ]
}
```

- Only real, confirmed entries are added; the initial file is `{"projects": []}` and renders an honest empty state.
- The renderer requires non-empty `id`, `title`, and `summary`; `image`, `links`, `role`, `stack`, `status`, and `featured` are optional. Invalid entries are skipped and reported in the status region rather than rendered as broken markup.

**Component behavior — `js/components/project-card.js`**

- `createProjectCard(project, index)` clones a `<template id="project-card-template">` from `index.html`, populates fields with `textContent`, and returns an `<article class="project-entry">`.
- The entry is an editorial index row: index number (decorative, `aria-hidden`), title as `<h3>`, summary, optional metadata (`role`, `stack`, `status`), optional image, and link list. Geometry and rhythm come from component classes; all values come from tokens.
- Links are created only for validated URLs; each gets an accessible label and `rel="noopener noreferrer"` when opening a new tab. Images carry required alt text from the data; missing images omit the media column cleanly.
- Components are pure DOM factories with no fetching, no global state, and no innerHTML; the same component can render any number of entries.
- **Rendering flow:** `projects.js` fetches JSON, runs `isValidProject()`, preserves authored order unless `featured` is used for one optional lead entry, and renders into `<ol id="project-list">`. If the list is empty or loading fails, the static fallback message stays and a `role="status"` message is updated.
- **No duplicated data:** unlike the old roadmap lab's inline JS fallback array, HTML never mirrors project records. The JSON file is the only project source.

```js
// Shape of the factory; not yet created in Session 1.
export function createProjectCard(project, index) {
  const fragment = template.content.cloneNode(true);
  const article = fragment.querySelector(".project-entry");
  article.dataset.projectId = project.id;
  article.querySelector(".project-entry__index").textContent = String(index + 1).padStart(2, "0");
  article.querySelector(".project-entry__title").textContent = project.title;
  article.querySelector(".project-entry__summary").textContent = project.summary;
  // Populate optional metadata, validated links, and image via DOM APIs only.
  return fragment;
}
```

**Styling:** `components.css` defines `.project-entry` with a ruled top border, index/label rail in monospace, fluid title, and a responsive grid; on narrow screens everything stacks. Entries are visually related but not identical boxed cards.

## 8. Deployment Approach

- **Host:** static hosting on GitHub Pages (or Netlify/Cloudflare Pages if chosen later). No build command; publish the repository root. Decision and domain selection are deferred until the capstone build is complete.
- **Pre-deploy gate:** all blockers resolved, no public `[CONTENT NEEDED]`, content sign-off, local QA (responsive, keyboard, zoom, reduced motion, console, links, Lighthouse), and confirmation that no secrets or external scripts exist.
- **Deploy steps (later):** verify `main` is clean; configure HTTPS (and optional custom domain); publish from `main`; add security headers where the host supports them; verify the live URL, relative assets, deep links, and social preview metadata.
- **No pipeline needed:** no build artifacts; rollback is a Git revert to the last good commit.
- **Roadmap finish line:** live URL plus the reflection document (process, what was learned, three best prompts) and presentation are prepared after deployment. None of this happens in Session 1; no push or deployment now.

## 9. Session 1 Deliverables

`Day-06/project-brief.md`, `Day-06/architecture-plan.md`, `Day-06/plan-amendments.md`, `Day-06/design-references.md`, and root `AGENTS.md`, plus the empty project skeleton. Only `AGENTS.md` is committed at the end of Session 1.
