import { MediaManager } from '@/components/admin/MediaManager';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import type { MediaAssetRecord } from '@/types/database';

export const dynamic = 'force-dynamic';

export default async function AdminMediaPage() {
  const supabase = await createSupabaseServerClient();
  let assets: MediaAssetRecord[] = [];

  if (supabase) {
    const { data } = await supabase
      .from('media_assets')
      .select('*')
      .order('created_at', { ascending: false });
    assets = (data as MediaAssetRecord[]) ?? [];
  }

  return (
    <div>
      <header className="admin-header">
        <div>
          <h1 className="admin-title">Media Library</h1>
          <p className="admin-subtitle">
            Upload, preview, copy URLs, and manage images and PDFs in Supabase Storage.
          </p>
        </div>
      </header>
      <MediaManager initialAssets={assets} />
    </div>
  );
}
