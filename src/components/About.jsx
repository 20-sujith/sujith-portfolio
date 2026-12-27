import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Download } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const HIGHLIGHTS = [
  { value: '2+', label: 'Years Experience' },
  { value: '9+', label: 'Production Systems' },
  { value: '30%', label: 'Query Speedup' },
  { value: '1000+', label: 'Event Participants' },
];

const CORE_TECH = [
  'PHP / OOP PHP',
  'MySQL',
  'JavaScript',
  'AJAX & jQuery',
  'React.js',
  'Node.js & Express',
  'MongoDB',
  'REST APIs',
];

export default function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.about-reveal',
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.about-stat',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.about-stats-grid',
            start: 'top 85%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full py-24 md:py-36 lg:py-40"
    >
      <div className="mx-auto w-full max-w-[1320px] px-6 md:px-12 lg:px-16">
        {/* Eyebrow & Section Header */}
        <div className="about-reveal flex items-center gap-4">
          <span className="h-px w-10 accent-line" />
          <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-muted">
            01 — Profile
          </span>
        </div>

        <h2 className="about-reveal mt-5 font-sans text-4xl font-bold uppercase tracking-tight text-primary sm:text-5xl md:text-6xl lg:text-7xl">
          ABOUT ME<span style={{ color: 'var(--accent-orange)' }}>.</span>
        </h2>

        {/* Editorial two-column layout */}
        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p className="about-reveal font-sans text-xl font-medium leading-[1.5] tracking-[-0.015em] text-primary sm:text-2xl md:text-[1.75rem]">
              I&apos;m Sujith S., a Full Stack Developer with 2+ years of professional experience
              in building scalable, database-driven web applications.
            </p>

            <p className="about-reveal mt-6 text-base leading-[1.85] text-secondary md:text-[1.06rem]">
              I specialize in PHP, MySQL, JavaScript, AJAX and jQuery, with hands-on experience
              in REST API integration, database optimization, production support and business
              application development.
            </p>

            <p className="about-reveal mt-5 text-base leading-[1.85] text-secondary md:text-[1.06rem]">
              I&apos;m also expanding my expertise in the MERN stack to build modern full-stack
              applications — bridging dependable backend engineering with clean, responsive user
              experiences.
            </p>

            <div className="about-reveal mt-10 flex flex-wrap items-center gap-4">
              <a
                href="/Sujith_S_Resume.pdf"
                download="Sujith_S_Resume.pdf"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[var(--text-primary)] px-6 py-3 font-mono text-xs uppercase tracking-[0.16em] text-[var(--bg)] transition-all duration-300 hover:scale-[1.02] hover:opacity-90"
              >
                <Download className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
                Download CV
              </a>

              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="group inline-flex items-center gap-2 rounded-full border border-subtle px-6 py-3 font-mono text-xs uppercase tracking-[0.16em] text-primary transition-all duration-300 hover:border-[var(--accent-orange)]"
              >
                View Selected Works
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 lg:pl-6">
            <div className="about-reveal border-t border-subtle pt-8 lg:border-t-0 lg:border-l lg:pl-10 lg:pt-2">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
                Core Focus
              </p>

              <div className="mt-5 flex flex-wrap gap-2.5">
                {CORE_TECH.map((tech) => (
                  <span
                    key={tech}
                    className="surface-panel rounded-full px-3.5 py-1.5 font-mono text-xs text-secondary transition-colors duration-300 hover:text-primary"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-10 space-y-4 border-t border-subtle pt-7 text-sm">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                    Base
                  </span>
                  <span className="text-primary">Tamil Nadu, India</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                    Current Role
                  </span>
                  <span className="text-primary">Full Stack Developer</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                    Education
                  </span>
                  <span className="text-primary">BCA (2020 – 2023)</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Minimal highlight strip */}
        <div className="about-stats-grid mt-20 grid grid-cols-2 gap-8 border-y border-subtle py-10 md:grid-cols-4 md:gap-6">
          {HIGHLIGHTS.map((item) => (
            <div key={item.label} className="about-stat">
              <div className="font-sans text-3xl font-bold tracking-tight text-primary sm:text-4xl md:text-5xl">
                {item.value}
              </div>
              <div className="mt-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
