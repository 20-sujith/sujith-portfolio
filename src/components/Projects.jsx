import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Github, Images } from 'lucide-react';
import { projects } from '../data/projects';
import { useProjectTransition } from '../context/ProjectTransitionContext';

gsap.registerPlugin(ScrollTrigger);

const FILTERS = ['All', 'Core PHP', 'MERN Stack'];
const FILTER_STORAGE_KEY = 'portfolio-projects-filter';

function readSavedFilter() {
  if (typeof window === 'undefined') return 'All';
  try {
    const saved = window.sessionStorage.getItem(FILTER_STORAGE_KEY);
    if (saved && FILTERS.includes(saved)) return saved;
  } catch {
    // Ignore storage errors
  }
  return 'All';
}

export default function Projects() {
  const sectionRef = useRef(null);
  const [activeFilter, setActiveFilter] = useState(readSavedFilter);
  const { navigateWithTransition } = useProjectTransition();

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return projects;
    return projects.filter((p) => p.filterTag === activeFilter);
  }, [activeFilter]);

  const handleFilterChange = (filter) => {
    setActiveFilter(filter);
    try {
      window.sessionStorage.setItem(FILTER_STORAGE_KEY, filter);
    } catch {
      // Ignore storage errors
    }
  };

  const handleOpenProject = (e, project) => {
    // Allow Cmd/Ctrl/Shift/middle-click to open in a new tab normally
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigateWithTransition(`/projects/${project.slug}`, {
      label: project.title,
      index: project.index,
      saveScroll: true,
    });
  };

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const header = sectionRef.current.querySelector('.projects-header');
      if (header) {
        if (header.getBoundingClientRect().top < window.innerHeight * 0.95) {
          gsap.set(header, { y: 0, opacity: 1 });
        } else {
          gsap.fromTo(
            header,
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
        }
      }

      gsap.utils.toArray('.project-card').forEach((card) => {
        const imgWrap = card.querySelector('.project-img-reveal');
        const alreadyInView = card.getBoundingClientRect().top < window.innerHeight * 0.95;

        if (alreadyInView) {
          gsap.set(card, { y: 0, opacity: 1 });
          if (imgWrap) {
            gsap.set(imgWrap, { clipPath: 'inset(0% 0% 0% 0%)', scale: 1 });
          }
          return;
        }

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
                  onClick={() => handleFilterChange(filter)}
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
            const detailPath = `/projects/${project.slug}`;

            return (
              <article
                key={project.id}
                className="project-card group grid items-center gap-8 lg:grid-cols-12 lg:gap-12"
              >
                {/* Project visual */}
                <div
                  className={`lg:col-span-7 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}
                >
                  <Link
                    to={detailPath}
                    onClick={(e) => handleOpenProject(e, project)}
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
                  </Link>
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
                    <Link
                      to={detailPath}
                      onClick={(e) => handleOpenProject(e, project)}
                      className="group/btn inline-flex items-center gap-2 rounded-full bg-[var(--text-primary)] px-5 py-2.5 font-mono text-xs uppercase tracking-[0.15em] text-[var(--bg)] transition-all duration-300 hover:scale-[1.02] hover:opacity-90"
                    >
                      View Project
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                    </Link>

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
    </section>
  );
}
