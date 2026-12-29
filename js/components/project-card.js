/* ==========================================================================
   Mariam Portfolio — Reusable Project Card Component
   Pure DOM factory cloning <template id="project-card-template">.
   Supports "featured", "standard", and "archive" variations.
   Never uses innerHTML. Validates URLs strictly.
   ========================================================================== */

const ALLOWED_PROTOCOLS = new Set(['https:', 'mailto:']);

export function isSafeUrl(rawUrl) {
  if (typeof rawUrl !== 'string') return false;
  const trimmed = rawUrl.trim();
  if (!trimmed) return false;

  // Reject protocol-relative and dangerous schemes before URL parsing.
  if (trimmed.startsWith('//')) return false;

  if (
    trimmed.startsWith('./') ||
    trimmed.startsWith('../') ||
    trimmed.startsWith('/') ||
    (!trimmed.includes(':') && !trimmed.startsWith('\\'))
  ) {
    return true;
  }

  try {
    const parsed = new URL(trimmed);
    return ALLOWED_PROTOCOLS.has(parsed.protocol);
  } catch {
    return false;
  }
}

export function isValidProject(project) {
  if (!project || typeof project !== 'object') return false;
  const hasId = typeof project.id === 'string' && project.id.trim().length > 0;
  const hasTitle = typeof project.title === 'string' && project.title.trim().length > 0;
  const hasSummary = typeof project.summary === 'string' && project.summary.trim().length > 0;
  return hasId && hasTitle && hasSummary;
}

export function createProjectCard(project, index, options = {}) {
  const template = document.getElementById('project-card-template');
  if (!(template instanceof HTMLTemplateElement)) {
    throw new Error('Missing #project-card-template element.');
  }

  const variant = options.variant === 'featured' || options.variant === 'archive'
    ? options.variant
    : 'standard';

  const fragment = template.content.cloneNode(true);
  const article = fragment.querySelector('.project-entry');
  const media = fragment.querySelector('.project-entry__media');
  const img = media ? media.querySelector('img') : null;
  const indexEl = fragment.querySelector('.project-entry__index');
  const titleEl = fragment.querySelector('.project-entry__title');
  const summaryEl = fragment.querySelector('.project-entry__summary');
  const metaEl = fragment.querySelector('.project-entry__meta');
  const stackEl = fragment.querySelector('.project-entry__stack');
  const actionsEl = fragment.querySelector('.project-entry__actions');

  article.dataset.projectId = project.id.trim();
  article.classList.add(`project-entry--${variant}`);

  if (indexEl) {
    indexEl.textContent = variant === 'archive'
      ? `A${index + 1}`
      : String(index + 1).padStart(2, '0');
  }

  if (titleEl) titleEl.textContent = project.title.trim();
  if (summaryEl) summaryEl.textContent = project.summary.trim();

  // Optional image (requires non-empty safe src and alt text).
  if (
    variant !== 'archive' &&
    media &&
    img &&
    project.image &&
    typeof project.image === 'object' &&
    isSafeUrl(project.image.src) &&
    typeof project.image.alt === 'string' &&
    project.image.alt.trim().length > 0
  ) {
    img.src = project.image.src.trim();
    img.alt = project.image.alt.trim();
    media.hidden = false;
  }

  // Optional metadata pairs (role, status).
  const metaPairs = [];
  if (typeof project.role === 'string' && project.role.trim()) {
    metaPairs.push(['Role', project.role.trim()]);
  }
  if (typeof project.status === 'string' && project.status.trim()) {
    metaPairs.push(['Status', project.status.trim()]);
  }
  if (metaEl && metaPairs.length > 0 && variant !== 'archive') {
    metaPairs.forEach(([label, value]) => {
      const wrap = document.createElement('div');
      const dt = document.createElement('dt');
      const dd = document.createElement('dd');
      dt.textContent = label;
      dd.textContent = value;
      wrap.append(dt, dd);
      metaEl.append(wrap);
    });
    metaEl.hidden = false;
  }

  // Optional technology labels.
  if (stackEl && Array.isArray(project.stack)) {
    const cleanTags = project.stack
      .filter((item) => typeof item === 'string' && item.trim().length > 0)
      .map((item) => item.trim());
    if (cleanTags.length > 0) {
      cleanTags.forEach((tag) => {
        const li = document.createElement('li');
        li.className = 'tech-tag';
        li.textContent = tag;
        stackEl.append(li);
      });
      stackEl.hidden = false;
    }
  }

  // Optional validated action links.
  if (actionsEl && Array.isArray(project.links)) {
    let added = 0;
    project.links.forEach((link) => {
      if (!link || typeof link !== 'object') return;
      if (typeof link.label !== 'string' || !link.label.trim()) return;
      if (!isSafeUrl(link.url)) return;

      const anchor = document.createElement('a');
      const url = link.url.trim();
      anchor.href = url;
      anchor.textContent = link.label.trim();
      anchor.className = added === 0 && variant === 'featured'
        ? 'btn btn--primary'
        : 'btn btn--ghost';

      if (/^https:/i.test(url)) {
        anchor.target = '_blank';
        anchor.rel = 'noopener noreferrer';
      }

      actionsEl.append(anchor);
      added += 1;
    });
    if (added > 0) actionsEl.hidden = false;
  }

  return fragment;
}
