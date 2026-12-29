'use client';

import { useCallback, useState } from 'react';
import type { ImageFramingConfig, PortfolioContentData, ProjectRecord } from '@/types/database';
import { AboutSection } from './AboutSection';
import { AmbientBackground } from './AmbientBackground';
import { AnalyticsTracker } from './AnalyticsTracker';
import { BackToTop } from './BackToTop';
import { BinaryIntro } from './BinaryIntro';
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
  framingByKey: Record<string, ImageFramingConfig>;
}

export function PortfolioShell({ content, projects, framingByKey }: PortfolioShellProps) {
  const [introOpen, setIntroOpen] = useState(true);
  const handleOpened = useCallback(() => setIntroOpen(false), []);
  const showTimeline = content.timeline.enabled && content.timeline.entries.length > 0;

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <SvgSprite />
      <BinaryIntro onOpened={handleOpened} />
      <AmbientBackground />
      <Navbar visible={!introOpen} showTimeline={showTimeline} />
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
        <TimelineSection timeline={content.timeline} />
        <ContactSection
          social={content.social_links}
          cvUrl={content.hero.cv_url}
          cvApproved={content.hero.cv_public_approved}
          sectionNum={showTimeline ? '05' : '04'}
        />
      </main>

      <FooterSection footer={content.footer} />
      <BackToTop />
    </>
  );
}
