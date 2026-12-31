import type {
  CertificateRecord,
  ImageFramingConfig,
  PortfolioContentData,
  ProjectRecord,
} from '@/types/database';
import { isSupabaseConfigured } from '@/lib/supabase/env';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { DEFAULT_CERTIFICATES } from './certificates';
import { DEFAULT_PORTFOLIO_CONTENT, DEFAULT_PROJECTS } from './defaults';

export interface PublicPortfolioBundle {
  content: PortfolioContentData;
  projects: ProjectRecord[];
  certificates: CertificateRecord[];
  framingByKey: Record<string, ImageFramingConfig>;
  supabaseConnected: boolean;
}

export async function getPublicPortfolioBundle(): Promise<PublicPortfolioBundle> {
  if (!isSupabaseConfigured()) {
    return {
      content: DEFAULT_PORTFOLIO_CONTENT,
      projects: DEFAULT_PROJECTS,
      certificates: DEFAULT_CERTIFICATES,
      framingByKey: {},
      supabaseConnected: false,
    };
  }

  try {
    const supabase = await createSupabaseServerClient();
    if (!supabase) {
      return {
        content: DEFAULT_PORTFOLIO_CONTENT,
        projects: DEFAULT_PROJECTS,
        certificates: DEFAULT_CERTIFICATES,
        framingByKey: {},
        supabaseConnected: false,
      };
    }

    const [contentRes, projectsRes, certsRes, framingRes] = await Promise.all([
      supabase.from('portfolio_content').select('section_key, data'),
      supabase
        .from('projects')
        .select('*')
        .eq('is_published', true)
        .order('sort_order', { ascending: true })
        .order('created_at', { ascending: false }),
      supabase
        .from('certificates')
        .select('*')
        .eq('is_published', true)
        .order('is_featured', { ascending: false })
        .order('sort_order', { ascending: true }),
      supabase.from('image_framing_configs').select('*'),
    ]);

    const merged: PortfolioContentData = structuredClone(DEFAULT_PORTFOLIO_CONTENT);
    if (contentRes.data) {
      for (const row of contentRes.data) {
        const key = row.section_key as keyof PortfolioContentData;
        if (key in merged && row.data && typeof row.data === 'object') {
          merged[key] = {
            ...merged[key],
            ...(row.data as Record<string, unknown>),
          } as never;
        }
      }
    }

    const framingByKey: Record<string, ImageFramingConfig> = {};
    if (framingRes.data) {
      for (const item of framingRes.data as ImageFramingConfig[]) {
        framingByKey[item.target_key] = item;
      }
    }

    const dbProjects = (projectsRes.data as ProjectRecord[]) ?? [];
    const dbCerts = (certsRes.data as CertificateRecord[]) ?? [];

    return {
      content: merged,
      projects: dbProjects.length > 0 ? dbProjects : DEFAULT_PROJECTS,
      certificates: dbCerts.length > 0 ? dbCerts : DEFAULT_CERTIFICATES,
      framingByKey,
      supabaseConnected: true,
    };
  } catch {
    return {
      content: DEFAULT_PORTFOLIO_CONTENT,
      projects: DEFAULT_PROJECTS,
      certificates: DEFAULT_CERTIFICATES,
      framingByKey: {},
      supabaseConnected: false,
    };
  }
}
