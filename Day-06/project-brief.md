# Mariam Portfolio — Project Brief

**Stage:** Day 6, Session 1 (planning only)  
**Date:** 2026-12-29

## Purpose and Audience

A distinctive, credible personal portfolio for Mariam. It should read as an authored editorial page rather than a generated template, and it must stay useful while authentic content is still being collected.

- **Primary audience:** recruiters, internship and graduate-program reviewers, and hiring contacts who scan quickly on mobile.
- **Secondary audience:** faculty, peers, and collaborators who want a clear overview and a reliable way to get in touch.
- **Purpose:** present Mariam's confirmed background and, once supplied, her real projects and contact routes in a direct, professional format.

## Confirmed Identity

Use only these facts:

- Name: Mariam.
- Egyptian.
- 21 years old.
- Computer Science student at the Faculty of Computers and Artificial Intelligence, Cairo University.

Everything beyond these facts is unknown and must be marked `[CONTENT NEEDED]` until Mariam supplies it.

## Core Sections

### 1. Hero

- Oversized name "Mariam" with the confirmed one-line academic identity.
- Supporting context: `[CONTENT NEEDED]` (short introduction or positioning statement).
- Portrait: `[CONTENT NEEDED]` (optional real photo; no stock or generated portrait).
- Actions: jump to Projects and Contact.
- No slogans, invented titles, or claims.

### 2. About

- Confirmed background: Egyptian, 21, Computer Science student at FCAI, Cairo University.
- Personal introduction: `[CONTENT NEEDED]`.
- Areas of interest, technical skills, and academic focus: `[CONTENT NEEDED]`.
- Achievements, experience, and activities: `[CONTENT NEEDED]` (only if real).

### 3. Projects

- Real projects only, presented as editorial entries rather than identical cards.
- Each entry can show: index number, title, concise summary, role, stack, optional image, and verified links (live/repository).
- Initial state: `[CONTENT NEEDED]`. No sample projects or placeholder work may look real.

### 4. Contact

- Public email: `[CONTENT NEEDED]`.
- Verified social/professional links (for example GitHub or LinkedIn only if Mariam confirms them): `[CONTENT NEEDED]`.
- Optional copy-email action; no fake form submission.

## Functional Requirements

- Responsive single-page site with anchored navigation for Hero, About, Projects, and Contact.
- Semantic HTML, separate CSS and vanilla JS modules; no framework or build step.
- Projects load from `data/projects.json` into reusable entries built from a `<template>`; static fallback and honest empty state when data is missing, empty, or fails to load.
- Contact links use real `mailto:` and external URLs only; no unverified endpoint.
- Content remains readable and navigable without JavaScript.
- Metadata: title and description use confirmed facts only.
- Small, fast, dependency-free, and privacy-respecting by default.

## Visual Direction

**Concept: Editorial Field Notes / Index.** A calm, typeset dossier that feels assembled by a person, not generated from a component kit.

- **Palette:** warm paper neutral background, deep ink text, muted rules, one restrained accent (proposed reference values: `#F3EFE6` paper, `#1A1815` ink, `#6B655C` muted text, `#D5CEC1` rules, `#B4452F` accent). Final values live in `css/tokens.css` and must pass contrast checks.
- **Typography:** serif display headings, neutral sans body copy, monospace metadata labels (section numbers, dates, tags). Self-hosted open-source WOFF2 files with system fallbacks.
- **Layout:** left-aligned, asymmetric editorial composition; numbered sections (`01`–`04`); generous whitespace; ruled dividers; project entries as typed index rows that reflow on small screens.
- **Imagery:** only real, approved assets. Typography and spacing carry the design before any image is added.
- **Motion:** minimal CSS transitions on interactive states; content is visible from first paint; reduced-motion support.
- **Avoid:** purple/cyan gradients, glows, glassmorphism, particle backgrounds, floating blobs, repeated equal card grids, generic developer slogans, and literal Egyptian/pyramidal decorative clichés.

## Explicit Non-Goals

- Inventing projects, skills, work history, achievements, certifications, testimonials, metrics, personality, or personal story.
- Stock imagery, fake project screenshots, or sample content that could be mistaken for real work.
- Generic template patterns (gradient hero, glow effects, endless card grid, stat counters, "passionate developer" copy).
- Copying any reference site's identity, copy, artwork, or layout.
- Frameworks, packages, build tooling, external CDNs, analytics, or tracking scripts.
- Backend features, CMS, authentication, blog, e-commerce, or a contact form without a real approved endpoint.
- Deployment, custom domain, or public release during Day 6, Session 1.
- Attribution, credit, or contributor blocks.

## Unknown Content To Supply

All items are marked `[CONTENT NEEDED]` in source and docs until provided.

| Area | Needed content |
| --- | --- |
| Hero | Approved short introduction or positioning line; optional portrait photo and alt text. |
| About | Bio/narrative; areas of interest; technical skills (languages, tools, frameworks); academic focus/year; languages spoken; optional activities. |
| Projects | For each real project: title, summary, Mariam's role, stack, status, screenshots/media, live and repository links, verified outcomes. |
| Experience | Internships, volunteering, leadership, or confirmation that none should be shown. |
| Achievements | Awards, honors, certifications, or confirmation that none should be shown. |
| Contact | Preferred public email; confirmed GitHub/LinkedIn/other links; contact method preference. |
| Assets | Real portrait and project images with permission and alt descriptions; optional resume PDF. |
| Launch | Chosen deployment host and domain (later); analytics decision (default: none). |

## Roadmap Alignment

The existing roadmap's Day 6 tasks cover planning-mode folder structure, a simple rendered page, a responsive CSS-only project card, and a mode-comparison reflection. Day 7 applies prompt frameworks to a cumulative challenge. The Final Project requires a live portfolio URL, a short reflection document including the three best prompts used, and a presentation. This project covers the portfolio itself; Day 6, Session 1 stops at planning and repository setup.

## Definition of Done

- **Content:** every public `[CONTENT NEEDED]` is either supplied and approved or intentionally omitted; all project and background claims are verified; no invented facts.
- **Design:** editorial direction applied consistently through design tokens; no generic template patterns; responsive from 320px to 1440px+ with no horizontal overflow.
- **Accessibility:** WCAG 2.2 AA checks pass (keyboard, focus, semantics, contrast, 200% zoom, reduced motion, alt text); content works without JavaScript.
- **Functional:** navigation, project rendering with empty/error fallback, and contact links work; no console errors; no broken links.
- **Performance and security:** no external requests, trackers, or secrets; asset and Lighthouse targets met; strict static security headers planned or configured.
- **Launch (later):** deployed over HTTPS at a live URL, re-verified after deployment, with the roadmap's reflection document (including three best prompts) and presentation prepared.

**Session 1 exit criteria:** brief, architecture plan, plan amendments, design references, and root `AGENTS.md` exist; Markdown checks pass; only root `AGENTS.md` is committed.
