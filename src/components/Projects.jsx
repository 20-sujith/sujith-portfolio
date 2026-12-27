import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Github,
  Images,
  Info,
  X,
} from 'lucide-react';
import { projects } from '../data/projects';

gsap.registerPlugin(ScrollTrigger);

const FILTERS = ['All', 'Core PHP', 'MERN Stack'];

function ProjectModal({ project, onClose }) {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    setActiveSlide(0);
  }, [project?.id]);

  const gallery = project?.images || [];
  const hasGallery = gallery.length > 1;
  const currentMedia = gallery[activeSlide] || {
    src: project?.image,
    label: project?.title,
  };

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (hasGallery && e.key === 'ArrowRight') {
        setActiveSlide((prev) => (prev + 1) % gallery.length);
      }
      if (hasGallery && e.key === 'ArrowLeft') {
        setActiveSlide((prev) => (prev - 1 + gallery.length) % gallery.length);
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose, hasGallery, gallery.length]);

  if (!project) return null;

  const goPrev = () => setActiveSlide((prev) => (prev - 1 + gallery.length) % gallery.length);
  const goNext = () => setActiveSlide((prev) => (prev + 1) % gallery.length);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <div
        className="absolute inset-0 bg-[#080d14]/82 backdrop-blur-md"
        onClick={onClose}
      />

      <div className="relative z-10 max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-[var(--border-strong)] bg-[var(--bg)] shadow-2xl">
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#111923]/75 text-white backdrop-blur-md transition-colors hover:border-[var(--accent-orange)] hover:text-[var(--accent-orange)]"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Preview banner with multi-screenshot gallery controls */}
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0c121a]">
          <img
            key={currentMedia.src}
            src={currentMedia.src}
            alt={`${project.title} — ${currentMedia.label}`}
            className="h-full w-full object-contain"
          />

          {/* Slide counter + screen name */}
          <div className="absolute bottom-4 left-4 z-10 flex items-center gap-2 rounded-full border border-white/15 bg-[#0c121a]/80 px-3.5 py-1.5 font-mono text-[11px] text-white/90 backdrop-blur-md">
            {hasGallery && (
              <span style={{ color: 'var(--accent-orange)' }}>
                {activeSlide + 1} / {gallery.length}
              </span>
            )}
            {hasGallery && <span className="opacity-40">•</span>}
            <span>{currentMedia.label}</span>
          </div>

          {hasGallery && (
            <>
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous screenshot"
                className="absolute left-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#0c121a]/75 text-white backdrop-blur-md transition-colors hover:border-[var(--accent-orange)] hover:text-[var(--accent-orange)]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next screenshot"
                className="absolute right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#0c121a]/75 text-white backdrop-blur-md transition-colors hover:border-[var(--accent-orange)] hover:text-[var(--accent-orange)]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
        </div>

        {/* Clickable thumbnail strip when project has multiple screenshots */}
        {hasGallery && (
          <div className="flex gap-2.5 overflow-x-auto border-b border-subtle bg-[#0d141d]/40 px-6 py-3 sm:px-8 md:px-10">
            {gallery.map((item, idx) => {
              const active = idx === activeSlide;
              return (
                <button
                  key={item.src}
                  type="button"
                  onClick={() => setActiveSlide(idx)}
                  aria-label={`View ${item.label}`}
                  className={`relative h-14 w-24 shrink-0 overflow-hidden rounded-lg border transition-all duration-200 ${
                    active
                      ? 'border-[var(--accent-orange)] ring-2 ring-[var(--accent-orange)]/40 opacity-100'
                      : 'border-subtle opacity-60 hover:opacity-95'
                  }`}
                >
                  <img
                    src={item.src}
                    alt={item.label}
                    className="h-full w-full object-cover object-top"
                  />
                </button>
              );
            })}
          </div>
        )}

        {/* Content */}
        <div className="p-6 sm:p-8 md:p-10">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--accent-orange)]">
              Case Study {project.index}
            </span>
            <span className="opacity-40">•</span>
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
              {project.category}
            </span>
          </div>

          <h3
            id="project-modal-title"
            className="mt-3 font-sans text-2xl font-bold tracking-tight text-primary sm:text-3xl md:text-4xl"
          >
            {project.title}
          </h3>

          <p className="mt-4 text-base leading-relaxed text-secondary">
            {project.description}
          </p>

          {/* Key highlights from resume */}
          <div className="mt-8 border-t border-subtle pt-6">
            <h4 className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
              Key Implementation Highlights
            </h4>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-secondary"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0"
                    style={{ color: 'var(--accent-orange)' }}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech stack */}
          <div className="mt-8 border-t border-subtle pt-6">
            <h4 className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
              Technology Stack
            </h4>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="surface-panel rounded-full px-3.5 py-1.5 font-mono text-xs text-primary"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Link status notice (honest placeholders) */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-subtle pt-6">
            {project.liveUrl || project.githubUrl ? (
              <div className="flex flex-wrap gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#ff7a3d] to-[#ff4f8b] px-5 py-2.5 font-mono text-xs uppercase tracking-[0.16em] text-white"
                  >
                    Live Demo
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-subtle px-5 py-2.5 font-mono text-xs uppercase tracking-[0.16em] text-primary hover:border-[var(--accent-orange)]"
                  >
                    <Github className="h-3.5 w-3.5" />
                    GitHub
                  </a>
                )}
              </div>
            ) : (
              <div className="flex items-start gap-2.5 rounded-xl border border-subtle bg-[var(--surface)] px-4 py-3 text-xs leading-relaxed text-secondary">
                <Info
                  className="mt-0.5 h-4 w-4 shrink-0"
                  style={{ color: 'var(--accent-orange)' }}
                />
                <span>
                  Live demo &amp; repository links are pending publication. Real URLs can be
                  added in <code className="text-primary">src/data/projects.js</code>.
                </span>
              </div>
            )}

            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-subtle px-5 py-2.5 font-mono text-xs uppercase tracking-[0.16em] text-primary transition-colors hover:border-[var(--border-strong)]"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const sectionRef = useRef(null);
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return projects;
    return projects.filter((p) => p.filterTag === activeFilter);
  }, [activeFilter]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.projects-header',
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

      gsap.utils.toArray('.project-card').forEach((card) => {
        gsap.fromTo(
          card,
          { y: 46, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 84%',
              once: true,
            },
          }
        );

        const imgWrap = card.querySelector('.project-img-reveal');
        if (imgWrap) {
          gsap.fromTo(
            imgWrap,
            { clipPath: 'inset(10% 0% 0% 0%)', scale: 1.04 },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              scale: 1,
              duration: 1.05,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 84%',
                once: true,
              },
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [activeFilter]);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative w-full py-24 md:py-32 lg:py-40"
    >
      <div className="mx-auto w-full max-w-[1320px] px-6 md:px-12 lg:px-16">
        {/* Header */}
        <div className="projects-header flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-4">
              <span className="h-px w-10 accent-line" />
              <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-muted">
                03 — Portfolio
              </span>
            </div>
            <h2 className="mt-5 font-sans text-4xl font-bold uppercase tracking-tight text-primary sm:text-5xl md:text-6xl lg:text-7xl">
              SELECTED WORKS<span style={{ color: 'var(--accent-orange)' }}>.</span>
            </h2>
          </div>

          {/* Filter pills */}
          <div className="flex flex-wrap items-center gap-2">
            {FILTERS.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-full px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] transition-all duration-300 ${
                    active
                      ? 'bg-gradient-to-r from-[#ff7a3d] to-[#ff4f8b] text-white shadow-[0_8px_22px_rgba(255,100,90,0.28)]'
                      : 'border border-subtle text-secondary hover:border-[var(--border-strong)] hover:text-primary'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Editorial alternating showcase */}
        <div className="mt-16 space-y-20 md:space-y-28">
          {filteredProjects.map((project, idx) => {
            const isEven = idx % 2 === 1;
            return (
              <article
                key={project.id}
                className="project-card group grid items-center gap-8 lg:grid-cols-12 lg:gap-12"
              >
                {/* Project visual */}
                <div
                  className={`lg:col-span-7 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="block w-full overflow-hidden rounded-2xl border border-subtle bg-[#0d141d] text-left transition-all duration-500 group-hover:border-[var(--border-strong)]"
                  >
                    <div className="project-img-reveal relative aspect-[16/9] w-full overflow-hidden">
                      <img
                        src={project.image}
                        alt={`${project.title} preview`}
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0d141d]/55 via-transparent to-transparent opacity-50 transition-opacity duration-500 group-hover:opacity-25" />

                      {/* Subtle top-left index badge */}
                      <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-[#111923]/72 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-white/95 backdrop-blur-md">
                        {project.index} / {project.category}
                      </span>

                      {/* Screenshot count badge when folder has multiple images */}
                      {project.images.length > 1 && (
                        <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#111923]/78 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-white/95 backdrop-blur-md">
                          <Images className="h-3 w-3 text-[#ff7a3d]" />
                          {project.images.length} Screens
                        </span>
                      )}
                    </div>
                  </button>
                </div>

                {/* Editorial text panel */}
                <div
                  className={`lg:col-span-5 ${
                    isEven ? 'lg:order-1 lg:pr-4' : 'lg:order-2 lg:pl-4'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs tracking-[0.2em] text-[var(--accent-orange)]">
                      {project.index}
                    </span>
                    <span className="h-px w-8 bg-[var(--border-strong)]" />
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                      {project.filterTag}
                    </span>
                  </div>

                  <h3 className="mt-4 font-sans text-2xl font-bold leading-tight tracking-tight text-primary sm:text-3xl md:text-[2.15rem]">
                    {project.title}
                  </h3>

                  <p className="mt-4 text-sm leading-[1.8] text-secondary md:text-[15.5px]">
                    {project.description}
                  </p>

                  {/* Tech chips */}
                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-subtle bg-[var(--surface)] px-2.5 py-1 font-mono text-[11px] text-secondary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="group/btn inline-flex items-center gap-2 rounded-full bg-[var(--text-primary)] px-5 py-2.5 font-mono text-xs uppercase tracking-[0.15em] text-[var(--bg)] transition-all duration-300 hover:scale-[1.02] hover:opacity-90"
                    >
                      View Project
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                    </button>

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-subtle px-5 py-2.5 font-mono text-xs uppercase tracking-[0.15em] text-primary transition-colors hover:border-[var(--accent-orange)]"
                      >
                        <Github className="h-3.5 w-3.5" />
                        GitHub
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Interactive Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
