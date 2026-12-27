import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import Scene3D from './Scene3D';

export default function Hero({ isDark }) {
  const heroRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !heroRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      tl.fromTo(
        '.hero-line-inner',
        { yPercent: 112, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 1.1, stagger: 0.1, delay: 0.25 }
      )
        .fromTo(
          '.hero-subtitle',
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out' },
          '-=0.55'
        )
        .fromTo(
          '.hero-scroll-indicator',
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.85, ease: 'power3.out' },
          '-=0.5'
        );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const handleScrollDown = () => {
    const about = document.getElementById('about');
    if (about) {
      about.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative flex h-screen min-h-[680px] w-full items-center justify-center overflow-hidden"
    >
      {/* Interactive Three.js 3D background */}
      <Scene3D isDark={isDark} />

      {/* Subtle ambient vignette so hero typography stays razor sharp */}
      <div
        className="pointer-events-none absolute inset-0 z-10 transition-all duration-700"
        style={{ background: 'var(--hero-vignette)' }}
      />

      {/* Centered cinematic hero typography */}
      <div className="relative z-20 mx-auto flex w-full max-w-[1280px] flex-col items-center px-6 text-center select-none">
        <h1 className="hero-title text-[clamp(3.3rem,10.8vw,9.4rem)] font-bold uppercase text-primary">
          <span className="block overflow-hidden pb-1">
            <span className="hero-line-inner inline-block">
              I&apos;M SUJITH
            </span>
          </span>
        </h1>

        <p className="hero-subtitle mt-6 max-w-2xl font-mono text-[11px] uppercase tracking-[0.26em] text-secondary sm:text-xs sm:tracking-[0.32em] md:mt-7">
          Full Stack Developer
          <span className="mx-3 opacity-45" style={{ color: 'var(--accent-orange)' }}>
            |
          </span>
          Problem Solver
        </p>
      </div>

      {/* Bottom animated pill scroll-down indicator — flex-centered so GSAP transform never shifts it */}
      <div className="pointer-events-none absolute inset-x-0 bottom-7 z-20 flex justify-center md:bottom-8">
        <button
          type="button"
          onClick={handleScrollDown}
          aria-label="Scroll to About section"
          className="hero-scroll-indicator pointer-events-auto group flex h-[48px] w-[26px] items-center justify-center overflow-hidden rounded-full border border-[var(--text-primary)]/80 transition-all duration-300 hover:border-[var(--text-primary)]"
        >
          <svg
            className="scroll-arrow-runner h-4 w-4 text-[var(--text-primary)] drop-shadow-[0_0_6px_rgba(255,255,255,0.45)]"
            viewBox="0 0 16 20"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M8 2V16M8 16L3.5 11.5M8 16L12.5 11.5"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </section>
  );
}
