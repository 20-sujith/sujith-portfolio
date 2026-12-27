import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GraduationCap } from 'lucide-react';
import { education } from '../data/experience';

gsap.registerPlugin(ScrollTrigger);

export default function Education() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.edu-reveal',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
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
      id="education"
      ref={sectionRef}
      className="relative w-full py-16 md:py-24"
    >
      <div className="mx-auto w-full max-w-[1320px] px-6 md:px-12 lg:px-16">
        <div className="edu-reveal flex items-center gap-4">
          <span className="h-px w-10 accent-line" />
          <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-muted">
            05 — Education
          </span>
        </div>

        <div className="edu-reveal surface-panel mt-8 flex flex-col justify-between gap-8 rounded-2xl p-8 md:flex-row md:items-center md:p-12">
          <div className="flex items-start gap-5">
            <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-subtle bg-[var(--bg)]/60 text-[var(--accent-orange)] sm:flex">
              <GraduationCap className="h-6 w-6" strokeWidth={1.6} />
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
                {education.period}
              </p>
              <h2 className="mt-2 font-sans text-2xl font-bold tracking-tight text-primary sm:text-3xl">
                {education.degree}
              </h2>
              <p className="mt-1.5 text-base text-secondary">
                {education.institution}, {education.location}
              </p>
            </div>
          </div>

          <div className="flex items-baseline gap-3 border-t border-subtle pt-5 md:flex-col md:items-end md:gap-1 md:border-l md:border-t-0 md:pl-10 md:pt-0">
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
              CGPA
            </span>
            <span className="font-sans text-3xl font-bold tracking-tight text-primary md:text-4xl">
              {education.cgpa}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
