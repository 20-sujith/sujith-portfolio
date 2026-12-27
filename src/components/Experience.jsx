import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, MapPin } from 'lucide-react';
import { experiences } from '../data/experience';

gsap.registerPlugin(ScrollTrigger);

export default function Experience() {
  const sectionRef = useRef(null);
  const lineRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.exp-header',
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

      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.exp-timeline',
              start: 'top 78%',
              end: 'bottom 68%',
              scrub: 0.6,
            },
          }
        );
      }

      gsap.fromTo(
        '.exp-item',
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.18,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.exp-timeline',
            start: 'top 80%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative w-full py-24 md:py-32 lg:py-36"
    >
      <div className="mx-auto w-full max-w-[1320px] px-6 md:px-12 lg:px-16">
        <div className="exp-header">
          <div className="flex items-center gap-4">
            <span className="h-px w-10 accent-line" />
            <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-muted">
              04 — Career
            </span>
          </div>
          <h2 className="mt-5 font-sans text-4xl font-bold uppercase tracking-tight text-primary sm:text-5xl md:text-6xl lg:text-7xl">
            MY JOURNEY<span style={{ color: 'var(--accent-orange)' }}>.</span>
          </h2>
        </div>

        {/* Animated Vertical Timeline */}
        <div className="exp-timeline relative mt-16 pl-8 md:pl-14">
          {/* Track */}
          <div
            className="absolute bottom-2 left-[11px] top-2 w-px md:left-[19px]"
            style={{ backgroundColor: 'var(--border)' }}
          />
          {/* Animated gradient fill line */}
          <div
            ref={lineRef}
            className="accent-line absolute bottom-2 left-[11px] top-2 w-px origin-top md:left-[19px]"
          />

          <div className="space-y-14">
            {experiences.map((exp, idx) => (
              <article key={exp.id} className="exp-item relative">
                {/* Timeline node */}
                <span
                  className="absolute -left-8 top-2 flex h-6 w-6 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg)] md:-left-14 md:h-10 md:w-10"
                  aria-hidden="true"
                >
                  <span
                    className={`h-2.5 w-2.5 rounded-full md:h-3 md:w-3 ${
                      idx === 0 ? 'accent-line shadow-[0_0_16px_rgba(255,122,61,0.75)]' : ''
                    }`}
                    style={idx === 0 ? undefined : { backgroundColor: 'var(--text-muted)' }}
                  />
                </span>

                <div className="surface-panel rounded-2xl p-7 md:p-10">
                  <div className="flex flex-col justify-between gap-4 border-b border-subtle pb-6 md:flex-row md:items-start">
                    <div>
                      <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--accent-orange)]">
                        <Briefcase className="h-3.5 w-3.5" />
                        <span>{exp.type}</span>
                      </div>
                      <h3 className="mt-3 font-sans text-2xl font-bold tracking-tight text-primary md:text-3xl">
                        {exp.role}
                      </h3>
                      <p className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-base text-secondary">
                        <span className="font-medium text-primary">{exp.company}</span>
                        <span className="opacity-40">•</span>
                        <span className="inline-flex items-center gap-1.5 text-sm">
                          <MapPin className="h-3.5 w-3.5 text-muted" />
                          {exp.location}
                        </span>
                      </p>
                    </div>

                    <div className="shrink-0 rounded-full border border-subtle px-4 py-1.5 font-mono text-xs tracking-[0.1em] text-secondary">
                      {exp.period}
                    </div>
                  </div>

                  <p className="mt-6 text-sm leading-relaxed text-secondary md:text-[15px]">
                    {exp.summary}
                  </p>

                  <ul className="mt-6 grid gap-3 sm:grid-cols-1 md:grid-cols-2 md:gap-x-8 md:gap-y-3.5">
                    {exp.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 text-sm leading-relaxed text-secondary"
                      >
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{ backgroundColor: 'var(--accent-orange)' }}
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 flex flex-wrap gap-2 border-t border-subtle pt-5">
                    {exp.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-[var(--bg)]/60 px-2.5 py-1 font-mono text-[11px] text-secondary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
