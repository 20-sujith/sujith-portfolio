import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useTheme } from './hooks/useTheme';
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

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const { isDark, toggleTheme } = useTheme();
  const progressRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !progressRef.current) return;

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

    return () => {
      anim.scrollTrigger?.kill();
      anim.kill();
    };
  }, []);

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
        <Hero isDark={isDark} />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
