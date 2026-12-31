import { CertificatesManager } from '@/components/admin/CertificatesManager';
import { DEFAULT_CERTIFICATES } from '@/lib/data/certificates';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import type { CertificateRecord } from '@/types/database';

export const dynamic = 'force-dynamic';

export default async function AdminCertificatesPage() {
  const supabase = await createSupabaseServerClient();
  let certs: CertificateRecord[] = DEFAULT_CERTIFICATES;

  if (supabase) {
    const { data } = await supabase
      .from('certificates')
      .select('*')
      .order('is_featured', { ascending: false })
      .order('sort_order', { ascending: true });
    if (data && data.length > 0) {
      certs = data as CertificateRecord[];
    }
  }

  return (
    <div>
      <header className="admin-header">
        <div>
          <h1 className="admin-title">Certificates</h1>
          <p className="admin-subtitle">
            Upload, edit, categorize, feature, reorder, and publish certificates shown on the homepage and /certificates.
          </p>
        </div>
      </header>
      <CertificatesManager initialCertificates={certs} />
    </div>
  );
}
