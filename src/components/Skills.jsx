import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Blocks,
  Compass,
  Database,
  Layout,
  Server,
  Wrench,
} from 'lucide-react';
import { skillCategories } from '../data/skills';

gsap.registerPlugin(ScrollTrigger);

const CATEGORY_ICONS = {
  backend: Server,
  frontend: Layout,
  database: Database,
  libraries: Blocks,
  tools: Wrench,
  concepts: Compass,
};

export default function Skills() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.skills-header',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.skill-card',
        { y: 34, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.skills-grid',
            start: 'top 82%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative w-full py-20 md:py-28 lg:py-32"
    >
      <div className="mx-auto w-full max-w-[1320px] px-6 md:px-12 lg:px-16">
        <div className="skills-header flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-4">
              <span className="h-px w-10 accent-line" />
              <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-muted">
                02 — Capabilities
              </span>
            </div>
            <h2 className="mt-5 font-sans text-4xl font-bold uppercase tracking-tight text-primary sm:text-5xl md:text-6xl">
              TECHNICAL SKILLS<span style={{ color: 'var(--accent-pink)' }}>.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-secondary md:text-right">
            A pragmatic toolkit refined across production PHP business systems and modern
            MERN stack engineering.
          </p>
        </div>

        <div className="skills-grid mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category) => {
            const Icon = CATEGORY_ICONS[category.id] || Server;
            return (
              <article
                key={category.id}
                className="skill-card surface-panel group relative overflow-hidden rounded-2xl p-7 hover:-translate-y-1 md:p-8"
              >
                {/* Subtle hover ambient corner glow */}
                <div
                  className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-25"
                  style={{
                    background:
                      'radial-gradient(circle, var(--accent-orange), var(--accent-pink))',
                  }}
                />

                <div className="relative flex items-start justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-subtle bg-[var(--bg)]/50 text-primary transition-colors duration-300 group-hover:border-[var(--accent-orange)] group-hover:text-[var(--accent-orange)]">
                    <Icon className="h-5 w-5" strokeWidth={1.6} />
                  </div>
                  <span className="font-mono text-xs tracking-[0.18em] text-muted">
                    {category.index}
                  </span>
                </div>

                <h3 className="relative mt-6 font-sans text-xl font-semibold tracking-tight text-primary">
                  {category.title}
                </h3>
                <p className="relative mt-2 text-sm leading-relaxed text-secondary">
                  {category.description}
                </p>

                <ul className="relative mt-6 flex flex-wrap gap-2 border-t border-subtle pt-5">
                  {category.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-md bg-[var(--bg)]/60 px-2.5 py-1 font-mono text-[11px] text-secondary transition-colors duration-300 group-hover:text-primary"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
