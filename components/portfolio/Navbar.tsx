'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';

interface NavbarProps {
  visible: boolean;
  showTimeline: boolean;
}

function subscribeTheme(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  return () => observer.disconnect();
}

function getThemeSnapshot(): 'light' | 'dark' {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

export function Navbar({ visible, showTimeline }: NavbarProps) {
  const navRef = useRef<HTMLElement | null>(null);
  const navContainerRef = useRef<HTMLDivElement | null>(null);
  const mobileBtnRef = useRef<HTMLButtonElement | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const theme = useSyncExternalStore(subscribeTheme, getThemeSnapshot, () => 'light');

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try {
      window.localStorage.setItem('mariam-portfolio-theme', next);
    } catch {
      /* Storage may be restricted */
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', next === 'dark' ? '#171512' : '#f4efe5');
  }

  useEffect(() => {
    const navbar = navRef.current;
    const navContainer = navContainerRef.current;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let isNavVertical = false;
    let isNavAnimating = false;
    let morphTimer = 0;

    function onScroll() {
      const scroll = window.scrollY || window.pageYOffset || 0;

      if (window.innerWidth > 992 && navbar && visible) {
        const shouldBeVertical = scroll > 150;
        if (shouldBeVertical !== isNavVertical && !isNavAnimating) {
          isNavVertical = shouldBeVertical;

          if (reducedMotion.matches) {
            navbar.classList.remove('animate-down', 'animate-up');
            navbar.classList.toggle('vertical-mode-content', shouldBeVertical);
            navbar.classList.toggle('vertical-static', shouldBeVertical);
            if (navContainer) navContainer.style.opacity = '1';
          } else {
            isNavAnimating = true;
            navbar.classList.remove('vertical-static');
            if (navContainer) navContainer.style.opacity = '0';

            window.setTimeout(() => {
              if (shouldBeVertical) {
                navbar.classList.remove('animate-up');
                navbar.classList.add('animate-down', 'vertical-mode-content');
              } else {
                navbar.classList.remove('animate-down');
                navbar.classList.add('animate-up');
              }

              morphTimer = window.setTimeout(() => {
                if (!shouldBeVertical) {
                  navbar.classList.remove('vertical-mode-content');
                }
                if (navContainer) navContainer.style.opacity = '1';
                isNavAnimating = false;
                const currentShould = (window.scrollY || 0) > 150;
                if (currentShould !== isNavVertical) onScroll();
              }, 2000);
            }, 300);
          }
        }
      }

      const sections = Array.from(document.querySelectorAll('main section[id]')) as HTMLElement[];
      let current = '';
      sections.forEach((section) => {
        if (scroll >= section.offsetTop - 250) {
          current = section.id;
        }
      });
      if (sections.length && scroll + window.innerHeight >= document.documentElement.scrollHeight - 4) {
        current = sections[sections.length - 1].id;
      }
      setActiveSection(current);
    }

    function onResize() {
      if (window.innerWidth <= 992 && navbar) {
        window.clearTimeout(morphTimer);
        isNavAnimating = false;
        isNavVertical = false;
        navbar.classList.remove('animate-down', 'animate-up', 'vertical-mode-content', 'vertical-static');
        if (navContainer) navContainer.style.opacity = '1';
      } else if (window.innerWidth > 992) {
        setMobileOpen(false);
      }
      onScroll();
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape' && mobileOpen) {
        event.preventDefault();
        setMobileOpen(false);
        mobileBtnRef.current?.focus();
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    document.addEventListener('keydown', onKeyDown);
    onScroll();

    return () => {
      window.clearTimeout(morphTimer);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [visible, mobileOpen]);

  const items = [
    { id: 'about', label: 'About', icon: '#icon-user' },
    { id: 'skills', label: 'Skills', icon: '#icon-layers' },
    { id: 'projects', label: 'Projects', icon: '#icon-folder' },
    ...(showTimeline ? [{ id: 'timeline', label: 'Timeline', icon: '#icon-briefcase' }] : []),
    { id: 'contact', label: 'Contact', icon: '#icon-mail' },
  ];

  return (
    <nav
      ref={navRef}
      className={`navbar${visible ? '' : ' hidden-nav'}${mobileOpen ? ' nav-open' : ''}`}
      id="navbar"
      aria-label="Primary navigation"
    >
      <div ref={navContainerRef} className="nav-container">
        <a href="#top" className="nav-logo" id="brand-link" aria-label="Mariam Sayed — back to top">
          <svg className="mark nav-logo__mark" viewBox="0 0 48 48" aria-hidden="true" focusable="false">
            <use href="#mark-mariam" />
          </svg>
          <span>Mariam Sayed</span>
        </a>

        <button
          ref={mobileBtnRef}
          type="button"
          className={`mobile-menu-btn${mobileOpen ? ' active' : ''}`}
          id="mobile-menu-btn"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          aria-controls="nav-links"
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          <span />
          <span />
          <span />
        </button>

        <div className={`nav-links${mobileOpen ? ' show' : ''}`} id="nav-links">
          {items.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`nav-link${isActive ? ' active' : ''}`}
                data-section={item.id}
                aria-current={isActive ? 'location' : undefined}
                onClick={() => {
                  if (window.innerWidth <= 992) setMobileOpen(false);
                }}
              >
                <span className="nav-text">{item.label}</span>
                <svg
                  className="nav-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  focusable="false"
                >
                  <use href={item.icon} />
                </svg>
              </a>
            );
          })}

          <button
            type="button"
            id="theme-toggle"
            className="theme-btn"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            <span className="nav-text" aria-hidden="true">
              Theme
            </span>
            <svg
              className="theme-icon sun"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              focusable="false"
            >
              <use href="#icon-sun" />
            </svg>
            <svg
              className="theme-icon moon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              focusable="false"
            >
              <use href="#icon-moon" />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
}
