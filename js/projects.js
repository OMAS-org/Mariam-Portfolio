/* ==========================================================================
   Mariam Portfolio — Projects Data Loader & Renderer
   Single source of truth: data/projects.json.
   Shows honest empty and error states without injecting sample projects.
   ========================================================================== */

import { createProjectCard, isValidProject } from './components/project-card.js';

const DATA_URL = 'data/projects.json';

function setStatus(el, message, isError = false) {
  if (!el) return;
  el.textContent = message;
  el.classList.toggle('project-status--error', isError);
  el.hidden = !message;
}

export async function initProjects() {
  const statusEl = document.getElementById('project-status');
  const featuredList = document.getElementById('project-featured-list');
  const standardList = document.getElementById('project-standard-list');
  const archiveList = document.getElementById('project-archive-list');

  if (!featuredList || !standardList || !archiveList) return;

  try {
    const response = await fetch(DATA_URL, { headers: { Accept: 'application/json' } });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const payload = await response.json();
    if (!payload || !Array.isArray(payload.projects)) {
      throw new Error('Invalid projects payload shape.');
    }

    const valid = payload.projects.filter(isValidProject);
    const skippedCount = payload.projects.length - valid.length;

    if (valid.length === 0) {
      const msg = skippedCount > 0
        ? `No valid projects found (${skippedCount} invalid entry skipped).`
        : 'No published projects yet. Real entries will appear here once supplied and approved.';
      setStatus(statusEl, msg, skippedCount > 0);
      return;
    }

    const featured = valid.filter((item) => item.featured === true || item.variant === 'featured');
    const archive = valid.filter((item) => item.variant === 'archive' && !featured.includes(item));
    const standard = valid.filter((item) => !featured.includes(item) && !archive.includes(item));

    featured.forEach((project, idx) => {
      featuredList.append(createProjectCard(project, idx, { variant: 'featured' }));
    });
    standard.forEach((project, idx) => {
      standardList.append(createProjectCard(project, idx, { variant: 'standard' }));
    });
    archive.forEach((project, idx) => {
      archiveList.append(createProjectCard(project, idx, { variant: 'archive' }));
    });

    const message = skippedCount > 0
      ? `Showing ${valid.length} project(s); ${skippedCount} invalid entry skipped.`
      : '';
    setStatus(statusEl, message, skippedCount > 0);
  } catch {
    setStatus(
      statusEl,
      'Unable to load project data right now. Serve this folder over HTTP(S) to load data/projects.json.',
      true
    );
  }
}
