# Mariam Portfolio — Agent Instructions

## Project

Independent personal portfolio for Mariam, built with semantic HTML, modern CSS, and vanilla JavaScript. No framework, no build step, no runtime dependencies. Planning lives in `Day-06/`; the website is built in a later session.

Current scope: Day 6, Session 1 is documentation and project setup only. Do not build the website or deploy until explicitly instructed.

## Confirmed Facts — Never Invent

Use only these confirmed facts about Mariam:

- Name: Mariam.
- Egyptian.
- 21 years old.
- Computer Science student at the Faculty of Computers and Artificial Intelligence, Cairo University.

Never invent or infer projects, technical skills, work history, achievements, certifications, awards, testimonials, metrics, contact details, personality traits, interests, or personal story.

Unknown content must remain marked `[CONTENT NEEDED]` in source and docs. Never replace a placeholder with plausible-sounding copy, sample projects, stock imagery, or a generic bio. Do not present unresolved placeholders as finished public content.

## Content Rules

- Core sections: Hero, About, Projects, Contact.
- Every project detail (title, role, stack, outcomes, links, media) must come from Mariam.
- Keep copy direct, factual, and professional; no developer slogans or unverified claims.
- No attribution, credit, or contributor blocks unless explicitly requested.

## Design System

- Visual direction: editorial "field notes" — warm paper background, ink text, one restrained accent, ruled lines, and typographic hierarchy. Avoid generic template styling.
- All colors, fonts, type sizes, spacing, radii, shadows, and motion durations live as CSS custom properties in `css/tokens.css`.
- Components consume tokens. No one-off hex colors, magic spacing values, or duplicated style definitions.
- Typography pairs a serif display face, sans body face, and monospace metadata labels, with reliable system fallbacks. No font CDN.
- Motion is minimal and optional. No animation may hide content, delay reading, or block interaction.

## Accessibility

- Meet WCAG 2.2 AA: semantic landmarks, one `<h1>`, logical heading order, skip link, visible focus, keyboard-operable controls, and 4.5:1 text contrast.
- Provide meaningful alt text for content images; mark decorative images and icons appropriately.
- `prefers-reduced-motion: reduce` disables non-essential motion.
- Content must remain visible and usable without JavaScript. JavaScript enhances; it never gates content.
- Support 200% zoom and 320px reflow without horizontal scrolling.

## Responsive Behavior

- Mobile-first CSS; fluid type and spacing with `clamp()`; add breakpoints where content needs them, not for device names.
- No hover-only functionality. Tap targets are at least 44x44 CSS pixels.
- Check 320px, 768px, 1024px, and 1440px widths before calling UI work done.

## Code & Data

- Keep concerns separate: `css/tokens.css`, `css/base.css`, `css/layout.css`, `css/components.css`, `css/utilities.css`; `js/main.js`, `js/projects.js`, `js/components/project-card.js`; content data in `data/projects.json`.
- `data/projects.json` is the single source of truth for projects. Never duplicate project data inline in JS or HTML.
- Build cards from a `<template>` using DOM APIs and `textContent`. Never inject fetched data with `innerHTML`.
- Keep functions small, names clear, and behavior progressively enhanced. No libraries, fonts, icons, or build tools from external sources without explicit approval.

## Security & Privacy

- Static site only. No secrets, tokens, analytics, trackers, or third-party scripts in the repository or page.
- Self-host approved assets under `assets/`. Restrict URL values to `https:`, `mailto:`, and relative paths.
- External links use `rel="noopener noreferrer"`.
- Contact UI must be honest: never show a success message without a real delivery mechanism. Do not add a form endpoint without approval.

## Working Rules

- Do not modify files outside this project. Do not stage or commit unrelated files; commit only when asked.
- Before finishing, check the browser render at target widths, keyboard navigation, console errors, broken links, and confirm no unresolved `[CONTENT NEEDED]` value is presented as finished content.
