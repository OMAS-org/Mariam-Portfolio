import { getPublicPortfolioBundle } from '@/lib/data/portfolio';
import { PortfolioShell } from '@/components/portfolio/PortfolioShell';

export const dynamic = 'force-dynamic';

export default async function PublicPortfolioPage() {
  const bundle = await getPublicPortfolioBundle();

  return (
    <PortfolioShell
      content={bundle.content}
      projects={bundle.projects}
      framingByKey={bundle.framingByKey}
    />
  );
}
