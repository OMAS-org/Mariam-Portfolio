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

export interface CertificateRecord {
  id: string;
  title: string;
  issuer: string;
  category: string;
  issue_date: string | null;
  description: string | null;
  file_url: string;
  preview_url: string | null;
  verification_url: string | null;
  is_featured: boolean;
  is_published: boolean;
  sort_order: number;
  created_at?: string;
  updated_at?: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  direction: 'left' | 'right';
  slow?: boolean;
  visible?: boolean;
  items: string[];
}

export interface TimelineEntry {
  id: string;
  type: 'experience' | 'education' | 'activity' | 'certificate' | 'training' | 'volunteering';
  date_range: string;
  role: string;
  organization: string;
  location?: string;
  bullets: string[];
  stack?: string[];
  link?: string;
  visible?: boolean;
}

export interface NavItemConfig {
  id: string;
  label: string;
  visible: boolean;
}

export interface PortfolioContentData {
  general: {
    display_name: string;
    short_name: string;
    site_title: string;
    site_description: string;
    robots_index: boolean;
  };
  intro: {
    enabled: boolean;
    welcome_label: string;
    headline: string;
    invitation_text: string;
    cta_label: string;
    matrix_density: 'low' | 'medium' | 'high';
  };
  hero: {
    visible: boolean;
    status_badge: string;
    headline: string;
    rotator_phrases: string[];
    identity_line: string;
    portrait_url: string | null;
    portrait_alt: string | null;
    slips: string[];
    primary_cta_label: string;
    cv_url: string | null;
    cv_public_approved: boolean;
  };
  about: {
    visible: boolean;
    section_title: string;
    lead_statement: string;
    academic_year: string | null;
    languages: string | null;
    introduction: string;
    interests_and_goals: string;
  };
  skills: {
    visible: boolean;
    groups: SkillGroup[];
  };
  certificates: {
    visible: boolean;
    section_title: string;
    section_aside: string;
    cta_label: string;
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
  branding: {
    logo_url: string;
    primary_color: string;
    secondary_color: string;
    default_theme: 'light' | 'dark';
  };
  navigation: {
    items: NavItemConfig[];
  };
  seo: {
    og_title: string;
    og_description: string;
    og_image_url: string | null;
  };
  footer: {
    identity_line: string;
    meta_note: string;
  };
}

export interface MediaAssetRecord {
  id: string;
  file_name: string;
  folder: string;
  mime_type: string;
  size_bytes: number;
  storage_path: string;
  public_url: string;
  created_at: string;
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
  | 'social_click'
  | 'certificate_click';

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
  certificate_clicks: number;
}
