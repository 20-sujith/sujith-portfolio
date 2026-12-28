import React from 'react';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { useProjectTransition } from '../context/ProjectTransitionContext';

export default function Footer() {
  const year = new Date().getFullYear();
  const { navigateHomeLogo } = useProjectTransition();

  const scrollToTop = () => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  return (
    <footer className="relative w-full border-t border-subtle py-12">
      <div className="mx-auto flex w-full max-w-[1320px] flex-col items-start justify-between gap-8 px-6 md:flex-row md:items-center md:px-12 lg:px-16">
        <div>
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigateHomeLogo();
            }}
            className="font-sans text-lg font-bold tracking-[0.14em] text-primary"
          >
            SUJITH<span style={{ color: 'var(--accent-orange)' }}>.</span>
          </a>
          <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
            © {year} Sujith S.
          </p>
        </div>

        <div className="flex items-center gap-4">
          <a
            href="mailto:sujith.7121@gmail.com"
            aria-label="Email Sujith"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-subtle text-secondary transition-colors hover:border-[var(--accent-orange)] hover:text-primary"
          >
            <Mail className="h-4 w-4" />
          </a>
          <a
            href="https://www.linkedin.com/in/sujith-s-0560b5258"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-subtle text-secondary transition-colors hover:border-[var(--accent-orange)] hover:text-primary"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href="https://github.com/20-sujith"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-subtle text-secondary transition-colors hover:border-[var(--accent-orange)] hover:text-primary"
          >
            <Github className="h-4 w-4" />
          </a>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="ml-2 flex h-10 w-10 items-center justify-center rounded-full border border-subtle text-primary transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent-orange)]"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
