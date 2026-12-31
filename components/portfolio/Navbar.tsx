'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Award,
  Briefcase,
  Crown,
  FolderKanban,
  Layers,
  LogOut,
  Mail,
  Moon,
  Sun,
  User,
} from 'lucide-react';
import type { NavItemConfig } from '@/types/database';
import { AdminLoginModal } from './AdminLoginModal';

interface NavbarProps {
  visible: boolean;
  showTimeline: boolean;
  displayName?: string;
  logoUrl?: string;
  navItems?: NavItemConfig[];
  certificatesOnly?: boolean;
  initialIsAdmin?: boolean;
}

function subscribeTheme(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  return () => observer.disconnect();
}

function getThemeSnapshot(): 'light' | 'dark' {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

export function Navbar({
  visible,
  showTimeline,
  displayName = 'Mariam',
  logoUrl = '/assets/branding/msr-icon.svg',
  navItems,
  certificatesOnly = false,
  initialIsAdmin = false,
}: NavbarProps) {
  const navRef = useRef<HTMLElement | null>(null);
  const navContainerRef = useRef<HTMLDivElement | null>(null);
  const mobileBtnRef = useRef<HTMLButtonElement | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(initialIsAdmin);
  const theme = useSyncExternalStore(subscribeTheme, getThemeSnapshot, () => 'light');

  // Verify admin session status on mount
  useEffect(() => {
    let cancelled = false;
    fetch('/api/auth/session')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && data && typeof data.isAdmin === 'boolean') {
          setIsAdmin(data.isAdmin);
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  // Accessible keyboard shortcut (Alt+Shift+A) to open admin login modal
  useEffect(() => {
    function onGlobalKey(e: KeyboardEvent) {
      if (e.altKey && e.shiftKey && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        if (!isAdmin) setLoginModalOpen(true);
      }
    }
    window.addEventListener('keydown', onGlobalKey);
    return () => window.removeEventListener('keydown', onGlobalKey);
  }, [isAdmin]);

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try {
      window.localStorage.setItem('mariam-portfolio-theme', next);
    } catch {
      /* Storage may be restricted */
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', next === 'dark' ? '#18112b' : '#f6f7fb');
  }

  async function handleLogout() {
    try {
      await fetch('/api/auth/session', { method: 'DELETE' });
    } finally {
      setIsAdmin(false);
      setMobileOpen(false);
    }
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
                  navbar.classList.remove('vertical-mode-content', 'animate-up');
                } else {
                  navbar.classList.remove('animate-down');
                  navbar.classList.add('vertical-static');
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

      if (!certificatesOnly) {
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
  }, [visible, mobileOpen, certificatesOnly]);

  function renderIcon(id: string) {
    const props = { size: 18, strokeWidth: 1.85, className: 'nav-icon', 'aria-hidden': true as const };
    switch (id) {
      case 'about':
        return <User {...props} />;
      case 'skills':
        return <Layers {...props} />;
      case 'projects':
        return <FolderKanban {...props} />;
      case 'certificates':
        return <Award {...props} />;
      case 'timeline':
        return <Briefcase {...props} />;
      case 'contact':
        return <Mail {...props} />;
      default:
        return <ArrowLeft {...props} />;
    }
  }

  const defaultItems = [
    { id: 'about', label: 'About', visible: true },
    { id: 'skills', label: 'Skills', visible: true },
    { id: 'projects', label: 'Projects', visible: true },
    { id: 'certificates', label: 'Certificates', visible: true },
    { id: 'timeline', label: 'Timeline', visible: showTimeline },
    { id: 'contact', label: 'Contact', visible: true },
  ];

  const items = certificatesOnly
    ? []
    : (navItems && navItems.length > 0 ? navItems : defaultItems).filter(
        (item) => item.visible && (item.id !== 'timeline' || showTimeline)
      );

  function handleBrandDoubleClick(e: React.MouseEvent) {
    e.preventDefault();
    if (!isAdmin) {
      setLoginModalOpen(true);
    }
  }

  return (
    <>
      <nav
        ref={navRef}
        className={`navbar${visible ? '' : ' hidden-nav'}${mobileOpen ? ' nav-open' : ''}`}
        id="navbar"
        aria-label="Primary navigation"
      >
        <div ref={navContainerRef} className="nav-container">
          <Link
            href={certificatesOnly ? '/' : '#top'}
            className="nav-logo"
            id="brand-link"
            aria-label={`${displayName} — back to home`}
            onDoubleClick={handleBrandDoubleClick}
            onKeyDown={(e) => {
              if (e.shiftKey && e.key === 'Enter' && !isAdmin) {
                e.preventDefault();
                setLoginModalOpen(true);
              }
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={logoUrl} alt="" className="mark nav-logo__mark" aria-hidden="true" />
            <span>MSR</span>
          </Link>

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
            {certificatesOnly ? (
              <Link
                href="/"
                className="nav-link"
                onClick={() => {
                  if (window.innerWidth <= 992) setMobileOpen(false);
                }}
              >
                <span className="nav-text">Back to Portfolio</span>
                <ArrowLeft size={18} strokeWidth={1.85} className="nav-icon" aria-hidden="true" />
              </Link>
            ) : (
              items.map((item) => {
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
                    {renderIcon(item.id)}
                  </a>
                );
              })
            )}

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
              <Sun size={18} strokeWidth={1.85} className="theme-icon sun" aria-hidden="true" />
              <Moon size={18} strokeWidth={1.85} className="theme-icon moon" aria-hidden="true" />
            </button>

            {isAdmin && (
              <>
                <Link
                  href="/admin/dashboard"
                  className="nav-admin-btn"
                  aria-label="Dashboard"
                  title="Dashboard"
                  onClick={() => {
                    if (window.innerWidth <= 992) setMobileOpen(false);
                  }}
                >
                  <Crown size={18} strokeWidth={1.85} aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  className="nav-admin-btn"
                  aria-label="Sign out"
                  title="Sign out"
                  onClick={() => void handleLogout()}
                >
                  <LogOut size={18} strokeWidth={1.85} aria-hidden="true" />
                </button>
              </>
            )}
          </div>
        </div>
      </nav>

      <AdminLoginModal
        open={loginModalOpen}
        onClose={() => setLoginModalOpen(false)}
        onAuthenticated={() => setIsAdmin(true)}
      />
    </>
  );
}
