import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Github,
} from 'lucide-react';
import { projects } from '../data/projects';
import { useProjectTransition } from '../context/ProjectTransitionContext';

function ScreenshotItem({ shot, projectTitle, index }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.figure
      initial={shouldReduceMotion ? { opacity: 0, y: 0 } : { opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: shouldReduceMotion ? 0.3 : 0.65,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="overflow-hidden rounded-2xl border border-subtle bg-[#0d141d]"
    >
      <div className="flex items-center justify-between gap-4 border-b border-subtle bg-[var(--surface)] px-5 py-3">
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
          Screen {String(index + 1).padStart(2, '0')}
        </span>
        <figcaption className="truncate font-mono text-[11px] text-secondary">
          {shot.label}
        </figcaption>
      </div>
      <div className="w-full overflow-hidden bg-[#0c121a]">
        <img
          src={shot.src}
          alt={`${projectTitle} — ${shot.label}`}
          loading={index === 0 ? 'eager' : 'lazy'}
          className="h-auto w-full object-contain"
        />
      </div>
    </motion.figure>
  );
}

export default function ProjectDetail() {
  const { slug } = useParams();
  const shouldReduceMotion = useReducedMotion();
  const { navigateWithTransition, navigateBackToProjects } = useProjectTransition();

  const currentIndex = projects.findIndex((p) => p.slug === slug);
  const project = currentIndex >= 0 ? projects[currentIndex] : null;
  const nextProject =
    currentIndex >= 0 ? projects[(currentIndex + 1) % projects.length] : null;

  useEffect(() => {
    // Always open a project detail page at the top (handles direct URL load & refresh too)
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [slug]);

  useEffect(() => {
    if (project) {
      document.title = `${project.title} — SUJITH S.`;
    } else {
      document.title = 'Project Not Found — SUJITH S.';
    }
    return () => {
      document.title = 'SUJITH S. — Full Stack Developer | PHP & MERN Stack';
    };
  }, [project]);

  const handleBackClick = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigateBackToProjects();
  };

  const handleNextClick = (e) => {
    if (!nextProject) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigateWithTransition(`/projects/${nextProject.slug}`, {
      label: nextProject.title,
      index: nextProject.index,
      saveScroll: false,
      restoreScroll: false,
      scrollTop: true,
    });
  };

  if (!project) {
    return (
      <section className="relative flex min-h-[75vh] w-full items-center pt-32 pb-24">
        <div className="mx-auto w-full max-w-[1320px] px-6 md:px-12 lg:px-16">
          <div className="flex items-center gap-4">
            <span className="h-px w-10 accent-line" />
            <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-muted">
              404 — Not Found
            </span>
          </div>
          <h1 className="mt-5 font-sans text-4xl font-bold uppercase tracking-tight text-primary sm:text-5xl md:text-6xl">
            PROJECT NOT FOUND<span style={{ color: 'var(--accent-orange)' }}>.</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-secondary">
            The project you&apos;re looking for doesn&apos;t exist or may have been moved.
          </p>
          <div className="mt-10">
            <Link
              to="/"
              onClick={handleBackClick}
              className="group inline-flex items-center gap-2 rounded-full bg-[var(--text-primary)] px-6 py-3 font-mono text-xs uppercase tracking-[0.16em] text-[var(--bg)] transition-all duration-300 hover:scale-[1.02] hover:opacity-90"
            >
              <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-0.5" />
              Back to projects
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const screenshots = project.images || [];
  const hasLinks = Boolean(project.liveUrl || project.githubUrl);

  return (
    <article className="relative w-full pt-28 pb-24 md:pt-36 md:pb-32">
      <div className="mx-auto w-full max-w-[1320px] px-6 md:px-12 lg:px-16">
        {/* Top Back Button */}
        <div>
          <Link
            to="/"
            onClick={handleBackClick}
            className="group inline-flex items-center gap-2 rounded-full border border-subtle bg-[var(--surface)] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-secondary backdrop-blur-md transition-colors hover:border-[var(--accent-orange)] hover:text-primary"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-0.5" />
            Back to projects
          </Link>
        </div>

        {/* Hero / Header */}
        <motion.header
          initial={shouldReduceMotion ? { opacity: 0, y: 0 } : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: shouldReduceMotion ? 0.3 : 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 md:mt-14"
        >
          <div className="flex flex-wrap items-center gap-3">
            <span className="h-px w-10 accent-line" />
            <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-[var(--accent-orange)]">
              Case Study {project.index}
            </span>
            <span className="text-muted opacity-40">•</span>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
              {project.category}
            </span>
          </div>

          <h1 className="mt-5 max-w-4xl font-sans text-4xl font-bold leading-[1.06] tracking-tight text-primary sm:text-5xl md:text-6xl">
            {project.title}
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-[1.85] text-secondary md:text-lg">
            {project.description}
          </p>

          {/* Live / GitHub links rendered only when available */}
          {hasLinks && (
            <div className="mt-8 flex flex-wrap items-center gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#ff7a3d] to-[#ff4f8b] px-6 py-3 font-mono text-xs uppercase tracking-[0.16em] text-white shadow-[0_8px_22px_rgba(255,100,90,0.28)] transition-transform duration-300 hover:scale-[1.02]"
                >
                  Live Site
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-subtle bg-[var(--surface)] px-6 py-3 font-mono text-xs uppercase tracking-[0.16em] text-primary transition-colors hover:border-[var(--accent-orange)]"
                >
                  <Github className="h-3.5 w-3.5" />
                  GitHub
                </a>
              )}
            </div>
          )}
        </motion.header>

        {/* Meta strip: Role & Tech Used */}
        <motion.section
          initial={shouldReduceMotion ? { opacity: 0, y: 0 } : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: shouldReduceMotion ? 0.3 : 0.6,
            delay: shouldReduceMotion ? 0 : 0.08,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mt-12 grid gap-8 border-y border-subtle py-8 md:mt-16 md:grid-cols-12 md:gap-10"
        >
          <div className="md:col-span-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
              My Role
            </p>
            <p className="mt-2.5 font-sans text-base font-medium text-primary">
              {project.role}
            </p>
            <p className="mt-1 font-mono text-xs text-secondary">{project.filterTag}</p>
          </div>

          <div className="md:col-span-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
              Tech Used
            </p>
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
        </motion.section>

        {/* Key Highlights (reusing existing project data) */}
        {project.highlights && project.highlights.length > 0 && (
          <motion.section
            initial={shouldReduceMotion ? { opacity: 0, y: 0 } : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: shouldReduceMotion ? 0.3 : 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="mt-12 md:mt-16"
          >
            <h2 className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
              Key Implementation Highlights
            </h2>
            <ul className="mt-5 grid gap-4 sm:grid-cols-2">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm leading-relaxed text-secondary md:text-[15px]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0"
                    style={{ color: 'var(--accent-orange)' }}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.section>
        )}

        {/* Screenshots gallery — fades and slides up on scroll */}
        <section className="mt-16 md:mt-24">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <span className="h-px w-10 accent-line" />
              <h2 className="font-mono text-[11px] uppercase tracking-[0.26em] text-muted">
                Screenshots
              </h2>
            </div>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
              {screenshots.length} {screenshots.length === 1 ? 'Image' : 'Images'}
            </span>
          </div>

          <div className="mt-8 space-y-8 md:mt-10 md:space-y-12">
            {screenshots.map((shot, idx) => (
              <ScreenshotItem
                key={`${shot.filename}-${idx}`}
                shot={shot}
                projectTitle={project.title}
                index={idx}
              />
            ))}
          </div>
        </section>

        {/* Bottom navigation: Back to projects & Next project */}
        <nav
          aria-label="Project navigation"
          className="mt-20 flex flex-col items-stretch justify-between gap-5 border-t border-subtle pt-10 sm:flex-row sm:items-center md:mt-24"
        >
          <Link
            to="/"
            onClick={handleBackClick}
            className="group inline-flex items-center justify-center gap-2 rounded-full border border-subtle px-6 py-3 font-mono text-xs uppercase tracking-[0.16em] text-primary transition-colors hover:border-[var(--accent-orange)] sm:justify-start"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-0.5" />
            Back to projects
          </Link>

          {nextProject && (
            <Link
              to={`/projects/${nextProject.slug}`}
              onClick={handleNextClick}
              className="group inline-flex items-center justify-center gap-3 rounded-full bg-[var(--text-primary)] px-6 py-3 font-mono text-xs uppercase tracking-[0.16em] text-[var(--bg)] transition-all duration-300 hover:scale-[1.02] hover:opacity-90 sm:justify-end"
            >
              <span className="flex items-center gap-2">
                <span>Next project</span>
                <span className="hidden opacity-60 md:inline">— {nextProject.title}</span>
              </span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
          )}
        </nav>
      </div>
    </article>
  );
}
