import { ProjectsManager } from '@/components/admin/ProjectsManager';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import type { ImageFramingConfig, ProjectRecord } from '@/types/database';

export const dynamic = 'force-dynamic';

export default async function AdminProjectsPage() {
  const supabase = await createSupabaseServerClient();
  let projects: ProjectRecord[] = [];
  const framingByKey: Record<string, ImageFramingConfig> = {};

  if (supabase) {
    const [projRes, frameRes] = await Promise.all([
      supabase
        .from('projects')
        .select('*')
        .order('sort_order', { ascending: true })
        .order('created_at', { ascending: false }),
      supabase.from('image_framing_configs').select('*'),
    ]);

    projects = (projRes.data as ProjectRecord[]) ?? [];
    for (const row of (frameRes.data as ImageFramingConfig[]) ?? []) {
      framingByKey[row.target_key] = row;
    }
  }

  return (
    <div>
      <header className="admin-header">
        <div>
          <h1 className="admin-title">Projects</h1>
          <p className="admin-subtitle">
            Create, edit, publish, order, and frame project images for Desktop and Mobile.
          </p>
        </div>
      </header>
      <ProjectsManager initialProjects={projects} initialFramingByKey={framingByKey} />
    </div>
  );
}
