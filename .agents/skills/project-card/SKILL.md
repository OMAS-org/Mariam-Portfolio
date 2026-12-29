---
name: project-card
description: Enforce consistent, accessible, token-driven project card presentation and data validation for Mariam's portfolio (`data/projects.json` + `js/components/project-card.js`). Use whenever adding, updating, reviewing, or styling project entries in `D:\Mariam-Portfolio`.
---

# Project Card Skill — Mariam Portfolio

Use this skill whenever working on project entries, `data/projects.json`, `#project-card-template`, `js/projects.js`, `js/components/project-card.js`, or `.project-entry*` styles.

## 1. Source of Truth & No-Fabrication Rule

- `data/projects.json` is the **single source of truth** for projects.
- Never duplicate project data inline in HTML or JavaScript.
- Never invent or add fake/sample project entries, outcomes, metrics, roles, stacks, or links.
- Keep `data/projects.json` as `{ "projects": [] }` until Mariam supplies and approves real entries.

## 2. Project Data Contract

### Required Fields (entry is skipped if any is missing or blank)
- `id` (`string`, non-empty unique slug)
- `title` (`string`, non-empty)
- `summary` (`string`, non-empty, factual description)

### Optional Fields
- `role` (`string | null`)
- `stack` (`string[]` — array of non-empty technology/method labels)
- `status` (`string | null` — e.g., confirmed completion status)
- `variant` (`"featured" | "standard" | "archive"`, defaults to `"standard"`)
- `featured` (`boolean` — when `true`, renders with the featured variation)
- `image` (`{ "src": string, "alt": string }` — omitted unless **both** fields pass validation)
- `links` (`Array<{ "label": string, "url": string, "type"?: "live" | "repo" | "file" }>`)

## 3. Image & Alt-Text Rules

- Self-host approved images under `assets/images/projects/`.
- Never use stock images, generated placeholders, or external hotlinks.
- Every image **must** have a non-empty, descriptive `alt` string in `data/projects.json`.
- If `image.src` fails URL validation or `image.alt` is empty, hide `.project-entry__media` cleanly.
- Use `loading="lazy"` and `decoding="async"`, with `aspect-ratio: 16 / 10` and `object-fit: cover` to prevent layout shift.
- Omit images on the `archive` variation.

## 4. Technology Label Rules

- Only list technologies, languages, or methods explicitly confirmed for that project.
- Render as `<ul class="project-entry__stack">` items with class `.tech-tag`.
- Trim whitespace and drop blank entries. Hide the list when empty.
- Never use external icon CDNs or devicon image badges.

## 5. External URL Validation & Action-Link Behavior

- Allow **only**:
  - `https:` absolute URLs
  - `mailto:` links
  - Relative paths (`./`, `../`, `/`, or bare path without scheme)
- Reject `javascript:`, `data:`, `vbscript:`, `http:`, protocol-relative (`//`), and malformed URLs.
- For `https:` links, always set `target="_blank"` and `rel="noopener noreferrer"`.
- Hide `.project-entry__actions` when no valid links remain.
- Never render a dead/fake link as active; never inject URLs or labels via `innerHTML`.

## 6. Presentation Variations

All three variations reuse `<template id="project-card-template">` and `createProjectCard(project, index, { variant })`:

1. **Featured (`.project-entry--featured`)**: Two-column layout on `>= 48rem` (media + body), accent top rule (`--color-accent`), paper shadow, numbered index (`01`), primary styling on the first action link.
2. **Standard (`.project-entry--standard`)**: Placed inside `.project-list--grid` (1 column mobile, 2 columns `>= 48rem`), ink top rule (`--color-ink`), numbered index (`02`), ghost action links.
3. **Compact / Archive (`.project-entry--archive`)**: Single-row hairline index (`A1`, `A2`), no image, no metadata `<dl>`, compact padding, transparent background, ideal for smaller utilities or downloads.

## 7. Empty & Error States

- Always keep `<p id="project-status" role="status" aria-live="polite">` accurate and honest:
  - **Empty (`projects: []`)**: State clearly that no published projects exist yet.
  - **Invalid entries skipped**: Report how many valid entries rendered and how many invalid entries were skipped.
  - **Fetch / JSON failure**: Keep a clear error message visible (`project-status--error`) reminding local viewers to serve over HTTP(S).
- Never fall back to sample or placeholder project cards.

## 8. Design Tokens & Visual Rules

- Consume CSS custom properties from `css/tokens.css` only — zero hard-coded hex colors, magic spacing values, or duplicate tokens.
- Keep the **Working Index** aesthetic: warm paper surfaces, hairline rules, serif titles (`--font-display`), sans prose (`--font-body`), monospace metadata/tags (`--font-mono`), restrained terracotta accent (`--color-accent`).
- Avoid generic card slop: no glassmorphism, no neon glows, no purple/cyan gradients, no hover-only content.

## 9. Accessibility Checklist

- Render cards via DOM APIs (`cloneNode`, `createElement`, `textContent`) — never `innerHTML`.
- Use `<ol>` lists with descriptive `aria-label` attributes (`Featured projects`, `Standard projects`, `Archive projects`).
- Keep decorative index numbers `aria-hidden="true"`.
- Maintain heading order (`<h2>` section -> `<h3>` project title).
- Ensure interactive links/buttons meet `>= 44×44px` (`--tap-target`) and visible `:focus-visible` outlines (`--color-focus`).
- Maintain `>= 4.5:1` text contrast in both light and dark themes.
