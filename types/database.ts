export type ProjectVariant = 'featured' | 'standard' | 'archive';

export interface FrameTransform {
  zoom: number;
  offsetX: number;
  offsetY: number;
}

export interface ImageFramingConfig {
  id: string;
  target_key: string;
  image_url: string;
  frame_width: number;
  frame_height: number;
  mobile_frame_width: number;
  mobile_frame_height: number;
  desktop_transform: FrameTransform;
  mobile_transform: FrameTransform;
  updated_at: string;
}

export interface ProjectRecord {
  id: string;
  slug: string;
  title: string;
  summary: string;
  variant: ProjectVariant;
  category: string | null;
  role: string | null;
  year: string | null;
  stack: string[];
  image_url: string | null;
  image_alt: string | null;
  repository_url: string | null;
  live_demo_url: string | null;
  external_url: string | null;
  download_url: string | null;
  download_label: string | null;
  is_featured: boolean;
  is_published: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  direction: 'left' | 'right';
  slow?: boolean;
  items: string[];
}

export interface TimelineEntry {
  id: string;
  type: 'experience' | 'education' | 'activity' | 'certificate';
  date_range: string;
  role: string;
  organization: string;
  location?: string;
  bullets: string[];
  stack?: string[];
  link?: string;
}

export interface PortfolioContentData {
  hero: {
    status_badge: string;
    headline: string;
    rotator_phrases: string[];
    identity_line: string;
    portrait_url: string | null;
    portrait_alt: string | null;
    slips: string[];
    cv_url: string | null;
    cv_public_approved: boolean;
  };
  about: {
    lead_statement: string;
    academic_year: string | null;
    languages: string | null;
    introduction: string;
    interests_and_goals: string;
  };
  skills: {
    groups: SkillGroup[];
  };
  social_links: {
    linkedin_url: string | null;
    github_url: string | null;
    linktree_url: string | null;
    email: string | null;
    contact_prompt: string;
  };
  timeline: {
    enabled: boolean;
    entries: TimelineEntry[];
  };
  footer: {
    identity_line: string;
    meta_note: string;
  };
}

export interface AdminUserRecord {
  id: string;
  user_id: string;
  email: string;
  role: 'owner' | 'admin';
  is_active: boolean;
  created_at: string;
}

export type AnalyticsEventType =
  | 'page_view'
  | 'section_view'
  | 'project_click'
  | 'social_click';

export interface AnalyticsEventRecord {
  id: string;
  event_type: AnalyticsEventType;
  path: string;
  section_id: string | null;
  target_label: string | null;
  project_id: string | null;
  device_type: 'desktop' | 'tablet' | 'mobile';
  created_at: string;
}

export interface AnalyticsDailyAggregate {
  day: string;
  page_views: number;
  section_views: number;
  project_clicks: number;
  social_clicks: number;
}
