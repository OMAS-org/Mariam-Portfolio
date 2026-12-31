import type { Metadata } from 'next';
import { getPublicPortfolioBundle } from '@/lib/data/portfolio';
import { PortfolioShell } from '@/components/portfolio/PortfolioShell';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  const { content } = await getPublicPortfolioBundle();
  return {
    title: content.general.site_title,
    description: content.general.site_description,
    robots: content.general.robots_index ? 'index, follow' : 'noindex, nofollow',
    openGraph: {
      title: content.seo.og_title || content.general.site_title,
      description: content.seo.og_description || content.general.site_description,
      images: content.seo.og_image_url ? [content.seo.og_image_url] : undefined,
    },
  };
}

export default async function PublicPortfolioPage() {
  const bundle = await getPublicPortfolioBundle();

  return (
    <PortfolioShell
      content={bundle.content}
      projects={bundle.projects}
      certificates={bundle.certificates}
      framingByKey={bundle.framingByKey}
    />
  );
}
