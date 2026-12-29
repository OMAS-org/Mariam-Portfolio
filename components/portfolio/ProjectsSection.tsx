'use client';

import type { ImageFramingConfig, ProjectRecord } from '@/types/database';
import { trackPortfolioEvent } from './AnalyticsTracker';
import { FramedImage } from './FramedImage';

interface ProjectsSectionProps {
  projects: ProjectRecord[];
  framingByKey: Record<string, ImageFramingConfig>;
  githubUrl: string | null;
}

function ProjectActions({ project }: { project: ProjectRecord }) {
  const hasAny =
    Boolean(project.repository_url) ||
    Boolean(project.download_url) ||
    Boolean(project.live_demo_url) ||
    Boolean(project.external_url);

  if (!hasAny) return null;

  const liveOrExternal = project.live_demo_url || project.external_url;
  const liveLabel = project.live_demo_url ? 'Live Demo' : 'External Link';

  return (
    <div className="project-actions">
      {project.repository_url && (
        <a
          className="btn btn--primary"
          href={project.repository_url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackPortfolioEvent({
              event_type: 'project_click',
              project_id: project.id,
              target_label: `${project.title}:repository`,
            })
          }
        >
          <svg
            className="icon icon--sm"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            focusable="false"
          >
            <use href="#icon-github" />
          </svg>
          Repository
        </a>
      )}
      {project.download_url && (
        <a
          className="btn btn--ghost"
          href={project.download_url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackPortfolioEvent({
              event_type: 'project_click',
              project_id: project.id,
              target_label: `${project.title}:download`,
            })
          }
        >
          <svg
            className="icon icon--sm"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            focusable="false"
          >
            <use href="#icon-download" />
          </svg>
          {project.download_label || 'Download'}
        </a>
      )}
      {liveOrExternal && (
        <a
          className="btn btn--ghost"
          href={liveOrExternal}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackPortfolioEvent({
              event_type: 'project_click',
              project_id: project.id,
              target_label: `${project.title}:live`,
            })
          }
        >
          <svg
            className="icon icon--sm"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            focusable="false"
          >
            <use href="#icon-external" />
          </svg>
          {liveLabel}
        </a>
      )}
    </div>
  );
}

export function ProjectsSection({ projects, framingByKey, githubUrl }: ProjectsSectionProps) {
  const featured = projects.filter((p) => p.is_featured || p.variant === 'featured');
  const archive = projects.filter((p) => p.variant === 'archive' && !featured.includes(p));
  const standard = projects.filter((p) => !featured.includes(p) && !archive.includes(p));

  const isEmpty = projects.length === 0;

  return (
    <section className="section" id="projects" aria-labelledby="projects-title">
      <div className="container">
        <header className="section-head">
          <p className="section-kicker">03 — Projects</p>
          <h2 className="section-title" id="projects-title">
            Projects
          </h2>
          <p className="section-aside">
            Real, verified work only. Each card displays media, title, concise metadata, and action buttons for verified destinations.
          </p>
        </header>

        {isEmpty ? (
          <>
            <div className="specimen-banner">
              <strong>Awaiting published projects</strong>
              <span>
                No projects have been published yet. Add real projects from the Admin Dashboard once Mariam supplies them.
              </span>
            </div>

            <article className="paper-card project-featured" aria-labelledby="featured-placeholder-title">
              <figure className="specimen-art project-featured__media">
                <div className="specimen-art__frame">
                  <span className="specimen-art__num">01</span>
                  <span>
                    Project image
                    <br />
                    [CONTENT NEEDED]
                  </span>
                </div>
              </figure>
              <div className="project-featured__body">
                <p className="project-index">Featured · 01</p>
                <h3 className="project-title" id="featured-placeholder-title">
                  [CONTENT NEEDED] Project title
                </h3>
                <dl className="project-meta">
                  <div>
                    <dt>Role</dt>
                    <dd>[CONTENT NEEDED]</dd>
                  </div>
                  <div>
                    <dt>Stack</dt>
                    <dd>[CONTENT NEEDED]</dd>
                  </div>
                  <div>
                    <dt>Year</dt>
                    <dd>[CONTENT NEEDED]</dd>
                  </div>
                </dl>
              </div>
            </article>
          </>
        ) : (
          <>
            {featured.map((project, idx) => (
              <article
                className="paper-card project-featured"
                key={project.id}
                aria-labelledby={`project-title-${project.id}`}
              >
                <figure className="specimen-art project-featured__media">
                  {project.image_url ? (
                    <FramedImage
                      src={project.image_url}
                      alt={project.image_alt || project.title}
                      framing={framingByKey[`project:${project.id}`]}
                    />
                  ) : (
                    <div className="specimen-art__frame">
                      <span className="specimen-art__num">{String(idx + 1).padStart(2, '0')}</span>
                      <span>No image provided</span>
                    </div>
                  )}
                </figure>
                <div className="project-featured__body">
                  <p className="project-index">Featured · {String(idx + 1).padStart(2, '0')}</p>
                  <h3 className="project-title" id={`project-title-${project.id}`}>
                    {project.title}
                  </h3>
                  <dl className="project-meta">
                    {project.role && (
                      <div>
                        <dt>Role</dt>
                        <dd>{project.role}</dd>
                      </div>
                    )}
                    {project.stack.length > 0 && (
                      <div>
                        <dt>Stack</dt>
                        <dd>{project.stack.join(' · ')}</dd>
                      </div>
                    )}
                    {project.year && (
                      <div>
                        <dt>Year</dt>
                        <dd>{project.year}</dd>
                      </div>
                    )}
                  </dl>
                  <ProjectActions project={project} />
                </div>
              </article>
            ))}

            {standard.length > 0 && (
              <div className="project-grid">
                {standard.map((project, idx) => (
                  <article
                    className="paper-card project-card"
                    key={project.id}
                    aria-labelledby={`project-title-${project.id}`}
                  >
                    <figure className="specimen-art project-card__media">
                      {project.image_url ? (
                        <FramedImage
                          src={project.image_url}
                          alt={project.image_alt || project.title}
                          framing={framingByKey[`project:${project.id}`]}
                        />
                      ) : (
                        <div className="specimen-art__frame">
                          <span className="specimen-art__num">{String(idx + 1).padStart(2, '0')}</span>
                          <span>No image provided</span>
                        </div>
                      )}
                    </figure>
                    <div className="project-card__body">
                      <p className="project-index">Project · {String(idx + 1).padStart(2, '0')}</p>
                      <h3 className="project-title" id={`project-title-${project.id}`}>
                        {project.title}
                      </h3>
                      <div className="tech-row">
                        {project.stack.slice(0, 4).map((tech) => (
                          <span className="tech" key={tech}>
                            {tech}
                          </span>
                        ))}
                        {project.year && <span className="tech">{project.year}</span>}
                      </div>
                      <ProjectActions project={project} />
                    </div>
                  </article>
                ))}
              </div>
            )}

            {archive.length > 0 && (
              <article className="paper-card project-archive" aria-labelledby="archive-title">
                <h3 className="project-archive__title" id="archive-title">
                  Archive &amp; downloads
                </h3>
                <div className="archive-list">
                  {archive.map((project, idx) => (
                    <div className="archive-row" key={project.id}>
                      <span className="archive-row__num" aria-hidden="true">
                        A{idx + 1}
                      </span>
                      <div>
                        <h4>{project.title}</h4>
                        <div className="tech-row">
                          {project.stack.map((tech) => (
                            <span className="tech" key={tech}>
                              {tech}
                            </span>
                          ))}
                          {project.year && <span className="tech">{project.year}</span>}
                        </div>
                        <ProjectActions project={project} />
                      </div>
                    </div>
                  ))}
                </div>
              </article>
            )}
          </>
        )}

        <aside className="paper-card github-cta" aria-labelledby="github-cta-title">
          <div className="github-cta__copy">
            <p className="project-index">GitHub</p>
            <h3 className="github-cta__title" id="github-cta-title">
              More work on GitHub
            </h3>
            {!githubUrl && (
              <p className="github-cta__note">
                Destination URL pending: <span className="needs">[CONTENT NEEDED]</span>
              </p>
            )}
          </div>
          {githubUrl ? (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary"
              onClick={() =>
                trackPortfolioEvent({
                  event_type: 'social_click',
                  target_label: 'projects:github_cta',
                })
              }
            >
              <svg
                className="icon icon--sm"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                focusable="false"
              >
                <use href="#icon-github" />
              </svg>
              Visit GitHub
              <svg
                className="icon icon--sm"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                focusable="false"
              >
                <use href="#icon-arrow-up-right" />
              </svg>
            </a>
          ) : (
            <button
              type="button"
              className="btn btn--primary is-pending"
              aria-disabled="true"
              disabled
              title="GitHub profile URL: [CONTENT NEEDED]"
            >
              <svg
                className="icon icon--sm"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                focusable="false"
              >
                <use href="#icon-github" />
              </svg>
              Visit GitHub
              <svg
                className="icon icon--sm"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                focusable="false"
              >
                <use href="#icon-arrow-up-right" />
              </svg>
            </button>
          )}
        </aside>
      </div>
    </section>
  );
}
