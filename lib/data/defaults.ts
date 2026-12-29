import type { PortfolioContentData } from '@/types/database';

/**
 * Confirmed baseline facts and explicit [CONTENT NEEDED] placeholders.
 * Never invent personal history, projects, skills, or URLs.
 */
export const DEFAULT_PORTFOLIO_CONTENT: PortfolioContentData = {
  hero: {
    status_badge: 'Open to Internships',
    headline: 'Mariam Sayed',
    rotator_phrases: [
      'Computer Science student',
      'Cairo University',
      'Open to Internships',
    ],
    identity_line:
      'Computer Science student at the Faculty of Computers and Artificial Intelligence, Cairo University.',
    portrait_url: null,
    portrait_alt: null,
    slips: ['CS Student', 'Open to Internships', 'FCAI · Cairo University'],
    cv_url: null,
    cv_public_approved: false,
  },
  about: {
    lead_statement:
      'Mariam Sayed is a Computer Science student at the Faculty of Computers and Artificial Intelligence, Cairo University.',
    academic_year: null,
    languages: null,
    introduction: '[CONTENT NEEDED]',
    interests_and_goals: '[CONTENT NEEDED]',
  },
  skills: {
    groups: [
      {
        id: 'group-1',
        title: 'Category 01 — [CONTENT NEEDED]',
        direction: 'left',
        items: [
          '[CONTENT NEEDED] Skill 01',
          '[CONTENT NEEDED] Skill 02',
          '[CONTENT NEEDED] Skill 03',
          '[CONTENT NEEDED] Skill 04',
          '[CONTENT NEEDED] Skill 05',
        ],
      },
      {
        id: 'group-2',
        title: 'Category 02 — [CONTENT NEEDED]',
        direction: 'right',
        items: [
          '[CONTENT NEEDED] Tool 01',
          '[CONTENT NEEDED] Tool 02',
          '[CONTENT NEEDED] Tool 03',
          '[CONTENT NEEDED] Tool 04',
          '[CONTENT NEEDED] Tool 05',
        ],
      },
      {
        id: 'group-3',
        title: 'Category 03 — [CONTENT NEEDED]',
        direction: 'left',
        slow: true,
        items: [
          '[CONTENT NEEDED] Concept 01',
          '[CONTENT NEEDED] Concept 02',
          '[CONTENT NEEDED] Concept 03',
          '[CONTENT NEEDED] Concept 04',
        ],
      },
    ],
  },
  social_links: {
    linkedin_url: null,
    github_url: null,
    linktree_url: null,
    email: null,
    contact_prompt: '[CONTENT NEEDED]',
  },
  timeline: {
    enabled: false,
    entries: [],
  },
  footer: {
    identity_line:
      'Computer Science student at the Faculty of Computers and Artificial Intelligence, Cairo University.',
    meta_note: 'Mariam Sayed · Portfolio',
  },
};
