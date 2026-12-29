# Mariam Portfolio — Plan Amendments

**Stage:** Day 6, Session 1 (Plan Mode review)  
**Date:** 2026-12-29

## Roadmap Inputs Inspected

Before drafting the plan, the existing roadmap was inspected read-only:

- `D:\AI_PromptEngineering_Roadmap_StudentsVersion.pdf` — one-page student roadmap ("1-Week Prompt Engineering Roadmap", 28 tasks + Final Project):
  - **Day 6 — Antigravity IDE:** Tasks 21–24 cover a Planning Mode folder-structure plan for a personal portfolio (hero, about, projects, contact), a Fast Mode hello page, a responsive CSS-only project card exercise, and a mode-comparison reflection.
  - **Day 7 — Cumulative Challenge:** Tasks 25–28 apply RISEN, structured JSON, examples, delimiters, debugging, comparison, and teach-back. No new portfolio features are specified.
  - **Final Project (after Day 7):** build a personal web portfolio that "looks good and professional" (explicitly no strict design or section requirements), deploy it to a live URL, and submit the URL, a reflection document (process, what was learned, three best prompts), and a presentation.
- `D:\AI-Prompt-Engineering-Roadmap\AI_Prompt_Engineering_Course_Study_Guide.md` — capstone exercise points to reference-driven web work and browser verification.
- `D:\AI-Prompt-Engineering-Roadmap\Day-02\task-5.md` and `Day-02/portfolio-lab/` — earlier generic portfolio-lab starter; its project data duplicated inline in JS and JSON was a documented drift risk, and its layout/sections were deliberately generic.
- `D:\AI-Prompt-Engineering-Roadmap\AGENTS.md` — prior repository instructions; not reused as project rules.

**Takeaway:** the roadmap leaves the Final Project visually open but requires deployment, a reflection with three best prompts, and a presentation. Day 6–7 tasks are prompt/IDE exercises, not a finished site. Mariam's brief adds stricter identity, no-fabrication, accessibility, and editorial-quality rules, so the plan below targets those.

## Initial Implementation Plan (before review)

1. Create `D:\Mariam-Portfolio` with a single-page HTML/CSS/JS site and four sections (Hero, About, Projects, Contact); initialize Git.
2. Use a dark, centered hero with a violet-to-cyan gradient and soft glow, bold sans-serif type, and animated fade-ins; add a "passionate Computer Science student building the future" tagline.
3. Populate About with a typical CS-student skills grid and three sample project cards so the layout looks complete before real content arrives.
4. Hard-code content in `index.html`; render the three-column project grid from an inline JavaScript array, mirroring the same records in `data/projects.json`.
5. Add a contact form posting to a third-party form service, social icon row from a CDN, Google Fonts, and basic analytics.
6. Style desktop-first with fixed breakpoints; add scroll-triggered reveal animations that start elements at `opacity: 0`; use hover overlays for project details.
7. After a quick desktop browser check, deploy to GitHub Pages at the end of the session and finish documentation afterward.

## Amendment 1 — Identity-Safe Editorial Direction Instead of a Generic Template

- **Initial plan proposed:** A dark centered hero with purple/cyan gradient, glow effects, generic tagline, sample skills, and sample projects to fill the page.
- **Why it was insufficient:** It violated the explicit non-goals (generic gradients, glows, developer slogans, fake projects/skills) and the no-fabrication rule. Sample content would blur real work and placeholders, and a common template look would undermine the goal of a distinctive, personal portfolio.
- **What changed:** Adopted the **Editorial Field Notes / Index** direction: warm paper and ink neutrals with one restrained accent, serif display + sans body + monospace metadata, numbered sections, asymmetric editorial layout, and ruled project entries. All unknown text is marked `[CONTENT NEEDED]`; no sample projects, skills, or bio are allowed. Literal Egyptian/pyramidal decoration clichés are explicitly excluded.
- **How it improves the result:** The site is honest by construction, looks intentional even with little content, and gives real material a clear place to land without a redesign. It also gives a testable visual standard for the future build.

## Amendment 2 — Progressive-Enhancement Project Architecture Instead of a JS-Only Card Grid

- **Initial plan proposed:** Three identical card columns rendered only by JavaScript from an inline array, with duplicate data in `data/projects.json`, and HTML injection for markup.
- **Why it was insufficient:** JS-only rendering hides projects when scripts fail and weakens semantics/SEO; duplicated data recreates the old portfolio-lab drift risk; `innerHTML` risks unsafe injection; a uniform card grid conflicts with the brief's non-goals; and there was no honest empty/error state for missing projects.
- **What changed:** `index.html` is a semantic shell with visible fallback states; `data/projects.json` is the single source of truth; `js/projects.js` fetches and validates data; `js/components/project-card.js` exposes `createProjectCard(project, index)` using a `<template>`, `textContent`, DOM APIs, validated URLs, and accessible labels. Entries are editorial index rows, not boxed clones. Empty, invalid, and fetch-failure states keep a visible message and update a polite live region. Local preview uses an HTTP server for `fetch()`.
- **How it improves the result:** Content remains readable without JavaScript, project data cannot drift, untrusted strings cannot become markup, adding a real project is a data-only change, and the reusable component still satisfies the architecture requirement without forcing a repetitive grid.

## Amendment 3 — Honest Static Contact and Privacy-First Dependencies

- **Initial plan proposed:** A third-party contact form, CDN-hosted fonts and icons, and analytics.
- **Why it was insufficient:** Without a verified endpoint the form would fake delivery or fail silently; external requests leak visitor data, add single points of failure, and conflict with the security/privacy and performance goals. Contact details were also unspecified, so any working form would be guesswork.
- **What changed:** Contact is a direct, verified `mailto:` link and confirmed profile links, with an optional copy-email button that falls back to text selection. No form ships until an endpoint, privacy need, and validation approach are approved. Fonts are self-hosted with system fallbacks, icons are inline SVG, and there are no trackers, analytics, CDNs, or third-party scripts. Code stays CSP-compatible with no inline styles/scripts.
- **How it improves the result:** Every contact action is truthful and functional with no backend, the page makes zero third-party requests, visitors are not tracked, and the site stays fast and portable with a small, auditable surface.

## Amendment 4 — Mobile-First Accessibility and Restrained Motion Instead of Desktop-First Animation

- **Initial plan proposed:** Desktop-first fixed breakpoints, scroll-triggered reveals starting at `opacity: 0`, hover-only project details, and no explicit accessibility target.
- **Why it was insufficient:** Content hidden until script/observer runs fails without JS or under reduced-motion preferences; hover-only details exclude touch and keyboard users; desktop-first CSS deprioritizes the likely mobile audience; and there was no measurable standard to verify.
- **What changed:** Mobile-first CSS with tokenized fluid type/spacing and content-driven breakpoints; everything visible from first paint; transitions limited to interactive states and wrapped in `prefers-reduced-motion: no-preference`. Added WCAG 2.2 AA criteria: landmarks, single `<h1>`, skip link, visible focus, contrast, 44px targets, alt text, 200% zoom, 320px reflow, semantic no-JS content, and a verification matrix. Added performance budgets and self-hosted asset rules.
- **How it improves the result:** The portfolio works on small screens, keyboards, screen readers, reduced-motion settings, and low-end devices by default; tasteful interaction no longer depends on hiding content; and "done" has objective checks.

## Amendment 5 — Docs-First Session 1 Scope and Gated Release Instead of Premature Build/Deploy

- **Initial plan proposed:** Build the page and deploy it to GitHub Pages at the end of Session 1, with documentation as an afterthought.
- **Why it was insufficient:** The brief explicitly says not to build the website or deploy yet. Deploying while facts are unknown would publish fabricated or placeholder content, and the roadmap's Final Project requires deployment only with a reflection (including three best prompts) and presentation prepared.
- **What changed:** Session 1 stops at the brief, architecture plan, amendments, design references, root `AGENTS.md`, and an empty folder skeleton. Git is initialized locally; only root `AGENTS.md` is committed with the required message; nothing is pushed or deployed. The architecture defines a pre-deploy gate and ties deployment to content sign-off and roadmap deliverables.
- **How it improves the result:** It respects scope, prevents an unverified public page, creates a clean reusable instruction file as the first commit, and leaves a deliberate handoff into the build session.

## Resulting Plan

The active plan is now captured by `Day-06/project-brief.md` and `Day-06/architecture-plan.md`; this file records only how and why it changed from the initial draft.
