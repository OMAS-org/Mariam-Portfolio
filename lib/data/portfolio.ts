import type { ImageFramingConfig, PortfolioContentData, ProjectRecord } from '@/types/database';
import { isSupabaseConfigured } from '@/lib/supabase/env';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { DEFAULT_PORTFOLIO_CONTENT } from './defaults';

export interface PublicPortfolioBundle {
  content: PortfolioContentData;
  projects: ProjectRecord[];
  framingByKey: Record<string, ImageFramingConfig>;
  supabaseConnected: boolean;
}

export async function getPublicPortfolioBundle(): Promise<PublicPortfolioBundle> {
  if (!isSupabaseConfigured()) {
    return {
      content: DEFAULT_PORTFOLIO_CONTENT,
      projects: [],
      framingByKey: {},
      supabaseConnected: false,
    };
  }

  try {
    const supabase = await createSupabaseServerClient();
    if (!supabase) {
      return {
        content: DEFAULT_PORTFOLIO_CONTENT,
        projects: [],
        framingByKey: {},
        supabaseConnected: false,
      };
    }

    const [contentRes, projectsRes, framingRes] = await Promise.all([
      supabase.from('portfolio_content').select('section_key, data'),
      supabase
        .from('projects')
        .select('*')
        .eq('is_published', true)
        .order('sort_order', { ascending: true })
        .order('created_at', { ascending: false }),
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

    return {
      content: merged,
      projects: (projectsRes.data as ProjectRecord[]) ?? [],
      framingByKey,
      supabaseConnected: true,
    };
  } catch {
    return {
      content: DEFAULT_PORTFOLIO_CONTENT,
      projects: [],
      framingByKey: {},
      supabaseConnected: false,
    };
  }
}
