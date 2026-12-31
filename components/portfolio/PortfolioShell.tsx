'use client';

import { useCallback, useState } from 'react';
import type {
  CertificateRecord,
  ImageFramingConfig,
  PortfolioContentData,
  ProjectRecord,
} from '@/types/database';
import { AboutSection } from './AboutSection';
import { AmbientBackground } from './AmbientBackground';
import { AnalyticsTracker } from './AnalyticsTracker';
import { BackToTop } from './BackToTop';
import { BinaryIntro } from './BinaryIntro';
import { CertificatesSection } from './CertificatesSection';
import { ContactSection } from './ContactSection';
import { CustomCursor } from './CustomCursor';
import { FooterSection } from './FooterSection';
import { HeroSection } from './HeroSection';
import { Navbar } from './Navbar';
import { ProjectsSection } from './ProjectsSection';
import { SkillsSection } from './SkillsSection';
import { SvgSprite } from './SvgSprite';
import { TimelineSection } from './TimelineSection';

interface PortfolioShellProps {
  content: PortfolioContentData;
  projects: ProjectRecord[];
  certificates: CertificateRecord[];
  framingByKey: Record<string, ImageFramingConfig>;
}

export function PortfolioShell({
  content,
  projects,
  certificates,
  framingByKey,
}: PortfolioShellProps) {
  const [introOpen, setIntroOpen] = useState(content.intro.enabled !== false);
  const handleOpened = useCallback(() => setIntroOpen(false), []);
  const showTimeline =
    content.timeline.enabled && content.timeline.entries.some((e) => e.visible !== false);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <SvgSprite />
      <BinaryIntro introConfig={content.intro} onOpened={handleOpened} />
      <AmbientBackground />
      <Navbar
        visible={!introOpen}
        showTimeline={showTimeline}
        displayName={content.general.display_name}
        logoUrl={content.branding.logo_url}
        navItems={content.navigation.items}
      />
      <CustomCursor />
      <AnalyticsTracker />

      <main id="main-content" tabIndex={-1}>
        <HeroSection
          hero={content.hero}
          social={content.social_links}
          portraitFraming={framingByKey['hero:portrait']}
          introOpen={introOpen}
        />
        <AboutSection about={content.about} statusBadge={content.hero.status_badge} />
        <SkillsSection skills={content.skills} />
        <ProjectsSection
          projects={projects}
          framingByKey={framingByKey}
          githubUrl={content.social_links.github_url}
        />
        <CertificatesSection
          certificates={certificates}
          config={content.certificates}
          sectionNum="04"
        />
        <TimelineSection timeline={content.timeline} sectionNum="05" />
        <ContactSection
          social={content.social_links}
          sectionNum={showTimeline ? '06' : '05'}
        />
      </main>

      <FooterSection
        footer={content.footer}
        displayName={content.general.display_name}
        logoUrl={content.branding.logo_url}
      />
      <BackToTop />
    </>
  );
}
