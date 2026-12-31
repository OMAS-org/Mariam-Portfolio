import type { Metadata } from 'next';
import { getPublicPortfolioBundle } from '@/lib/data/portfolio';
import { CertificatesGallery } from '@/components/portfolio/CertificatesGallery';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Certificates — Mariam Sayed',
  description:
    'Verified courses, specializations, and training certificates of Mariam Sayed.',
};

export default async function CertificatesPage() {
  const bundle = await getPublicPortfolioBundle();
  return <CertificatesGallery certificates={bundle.certificates} />;
}
