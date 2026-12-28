import React, { useEffect, useLayoutEffect, useRef } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useTheme } from './hooks/useTheme';
import {
  ProjectTransitionProvider,
  useProjectTransition,
} from './context/ProjectTransitionContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CursorBubble from './components/CursorBubble';
import ProjectDetail from './pages/ProjectDetail';

gsap.registerPlugin(ScrollTrigger);

function HomePage({ isDark }) {
  const location = useLocation();
  const { consumeHomeScroll } = useProjectTransition();

  useLayoutEffect(() => {
    const targetSection = location.state?.scrollTo;
    if (targetSection) {
      const el = document.getElementById(targetSection);
      if (el) {
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
      }
      window.history.replaceState({}, document.title);
      return;
    }

    const savedY = consumeHomeScroll();
    if (savedY !== null) {
      window.scrollTo({ top: savedY, behavior: 'instant' });
      const raf1 = window.requestAnimationFrame(() => {
        window.scrollTo({ top: savedY, behavior: 'instant' });
        ScrollTrigger.refresh();
      });
      return () => window.cancelAnimationFrame(raf1);
    }

    // Ensure non-restored visits start at the top cleanly
    if (location.key === 'default') {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [consumeHomeScroll, location.key, location.state]);

  return (
    <>
      <Hero isDark={isDark} />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Education />
      <Contact />
    </>
  );
}

function AppShell() {
  const { isDark, toggleTheme } = useTheme();
  const location = useLocation();
  const progressRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!progressRef.current) return;

    if (prefersReduced) {
      gsap.set(progressRef.current, { scaleX: 0 });
      return;
    }

    gsap.set(progressRef.current, { scaleX: 0 });

    const anim = gsap.to(progressRef.current, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.25,
      },
    });

    const refreshId = window.setTimeout(() => ScrollTrigger.refresh(), 120);

    return () => {
      window.clearTimeout(refreshId);
      anim.scrollTrigger?.kill();
      anim.kill();
    };
  }, [location.pathname]);

  return (
    <div className="relative min-h-screen w-full overflow-x-clip bg-[var(--bg)] text-[var(--text-primary)]">
      {/* Subtle film grain */}
      <div className="noise-overlay" aria-hidden="true" />

      {/* Custom blending cursor bubble */}
      <CursorBubble />

      {/* Top scroll progress indicator */}
      <div
        ref={progressRef}
        aria-hidden="true"
        className="accent-line fixed left-0 right-0 top-0 z-[60] h-[2px] origin-left scale-x-0"
      />

      {/* Persistent transparent navbar */}
      <Navbar isDark={isDark} onToggleTheme={toggleTheme} />

      <main>
        <Routes>
          <Route path="/" element={<HomePage isDark={isDark} />} />
          <Route path="/projects/:slug" element={<ProjectDetail />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ProjectTransitionProvider>
          <AppShell />
        </ProjectTransitionProvider>
      </BrowserRouter>
    </MotionConfig>
  );
}
