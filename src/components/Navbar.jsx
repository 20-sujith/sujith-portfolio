import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Menu, X } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

const NAV_LINKS = [
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ isDark, onToggleTheme }) {
  const navRef = useRef(null);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReduced && navRef.current) {
      gsap.fromTo(
        navRef.current,
        { y: -24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', delay: 0.15 }
      );
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sections = ['home', 'about', 'skills', 'projects', 'experience', 'education', 'contact']
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-35% 0px -45% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (id) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        ref={navRef}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'py-3.5 backdrop-blur-xl border-b border-subtle'
            : 'py-6 border-b border-transparent'
        }`}
        style={{
          backgroundColor: scrolled ? 'var(--nav-bg)' : 'transparent',
        }}
      >
        <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-6 md:px-12 lg:px-16">
          {/* Brand mark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            className="group flex items-center gap-0.5 font-sans text-lg font-bold tracking-[0.14em] text-primary transition-opacity hover:opacity-80 md:text-xl"
          >
            <span>SUJITH</span>
            <span
              className="inline-block transition-transform duration-300 group-hover:scale-125"
              style={{ color: 'var(--accent-orange)' }}
            >
              .
            </span>
          </a>

          {/* Desktop nav */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-9 md:flex"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.id);
                  }}
                  className={`relative font-mono text-xs uppercase tracking-[0.18em] transition-colors duration-300 ${
                    isActive
                      ? 'text-primary'
                      : 'text-secondary hover:text-primary'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute -bottom-2 left-0 h-[1.5px] w-full origin-left rounded-full transition-transform duration-300 accent-line ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}

            <div className="ml-2">
              <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
            </div>
          </nav>

          {/* Mobile controls */}
          <div className="flex items-center gap-3 md:hidden">
            <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-subtle text-primary transition-colors hover:border-[var(--border-strong)]"
              style={{ background: 'var(--surface)' }}
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer overlay */}
      <div
        className={`fixed inset-0 z-40 flex flex-col justify-center px-8 transition-all duration-500 md:hidden ${
          mobileOpen
            ? 'pointer-events-auto opacity-100'
            : 'pointer-events-none opacity-0'
        }`}
        style={{
          backgroundColor: isDark
            ? 'rgba(11, 16, 23, 0.96)'
            : 'rgba(244, 241, 236, 0.96)',
          backdropFilter: 'blur(20px)',
        }}
      >
        <nav aria-label="Mobile navigation" className="flex flex-col gap-5">
          {[{ id: 'about', label: 'About' }, { id: 'skills', label: 'Skills' }, ...NAV_LINKS].map(
            (link, idx) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.id);
                }}
                style={{ transitionDelay: `${mobileOpen ? idx * 45 : 0}ms` }}
                className={`flex items-baseline font-sans text-xl font-medium tracking-tight transition-all duration-500 sm:text-2xl ${
                  mobileOpen
                    ? 'translate-y-0 opacity-100'
                    : 'translate-y-6 opacity-0'
                } ${activeSection === link.id ? 'accent-text' : 'text-primary'}`}
              >
                <span className="mr-3.5 font-mono text-[11px] text-muted">
                  0{idx + 1}
                </span>
                {link.label}
              </a>
            )
          )}
        </nav>

        <div className="mt-10 border-t border-subtle pt-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
            Tamil Nadu, India
          </p>
          <a
            href="mailto:sujith.7121@gmail.com"
            className="mt-2 block text-sm text-secondary hover:text-primary"
          >
            sujith.7121@gmail.com
          </a>
        </div>
      </div>
    </>
  );
}
