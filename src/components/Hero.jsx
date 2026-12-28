import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowDownRight, Download } from 'lucide-react';
import { useProjectTransition } from '../context/ProjectTransitionContext';

const CODE_TOKENS = [
  { text: 'const', type: 'keyword' },
  { text: ' ', type: 'plain' },
  { text: 'developer', type: 'variable' },
  { text: ' = {\n', type: 'punctuation' },
  { text: '  ', type: 'plain' },
  { text: 'name', type: 'property' },
  { text: ': ', type: 'punctuation' },
  { text: '"Sujith S"', type: 'string' },
  { text: ',\n', type: 'punctuation' },
  { text: '  ', type: 'plain' },
  { text: 'experience', type: 'property' },
  { text: ': ', type: 'punctuation' },
  { text: '"3 years with PHP"', type: 'string' },
  { text: ',\n', type: 'punctuation' },
  { text: '  ', type: 'plain' },
  { text: 'learning', type: 'property' },
  { text: ': ', type: 'punctuation' },
  { text: '"MERN stack"', type: 'string' },
  { text: ',\n', type: 'punctuation' },
  { text: '  ', type: 'plain' },
  { text: 'skills', type: 'property' },
  { text: ': [', type: 'punctuation' },
  { text: '"PHP"', type: 'string' },
  { text: ', ', type: 'punctuation' },
  { text: '"MySQL"', type: 'string' },
  { text: ', ', type: 'punctuation' },
  { text: '"React"', type: 'string' },
  { text: ', ', type: 'punctuation' },
  { text: '"Node.js"', type: 'string' },
  { text: ', ', type: 'punctuation' },
  { text: '"MongoDB"', type: 'string' },
  { text: ']\n', type: 'punctuation' },
  { text: '};', type: 'punctuation' },
];

const TOTAL_CHARS = CODE_TOKENS.reduce((sum, tok) => sum + tok.text.length, 0);

function getTokenColor(type, isDark) {
  switch (type) {
    case 'keyword':
      return isDark ? '#ff6b9a' : '#c72863';
    case 'variable':
      return isDark ? '#f5f5f5' : '#151921';
    case 'property':
      return isDark ? '#6bd6c7' : '#0f766e';
    case 'string':
      return isDark ? '#ffa861' : '#c25117';
    case 'punctuation':
      return isDark ? '#8b97aa' : '#5e6878';
    default:
      return isDark ? '#e5e9f0' : '#1f2430';
  }
}

function renderHighlightedCode(charLimit, isDark) {
  let remaining = charLimit;
  const parts = [];

  for (let i = 0; i < CODE_TOKENS.length; i++) {
    if (remaining <= 0) break;
    const token = CODE_TOKENS[i];
    const slice = token.text.slice(0, remaining);
    remaining -= slice.length;

    parts.push(
      <span key={i} style={{ color: getTokenColor(token.type, isDark) }}>
        {slice}
      </span>
    );
  }

  return parts;
}

export default function Hero({ isDark }) {
  const heroRef = useRef(null);
  const { introDone } = useProjectTransition();
  const [typedCount, setTypedCount] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? TOTAL_CHARS
        : 0;
    }
    return 0;
  });

  // Entrance animations for text & editor (runs after first-load Curtain wipes off)
  useEffect(() => {
    if (!heroRef.current) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const staggerEls = heroRef.current.querySelectorAll('.hero-stagger');
    const editorEl = heroRef.current.querySelector('.hero-editor-wrap');

    if (!introDone) {
      gsap.set(staggerEls, { opacity: 0, y: prefersReduced ? 0 : 24 });
      if (editorEl) gsap.set(editorEl, { opacity: 0, y: prefersReduced ? 0 : 26 });
      return;
    }

    const ctx = gsap.context(() => {
      if (prefersReduced) {
        gsap.to([...staggerEls, editorEl].filter(Boolean), {
          opacity: 1,
          y: 0,
          duration: 0.35,
          ease: 'power2.out',
        });
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        '.hero-stagger',
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.72, stagger: 0.08 }
      ).fromTo(
        '.hero-editor-wrap',
        { y: 26, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.78, ease: 'power3.out' },
        '-=0.45'
      );
    }, heroRef);

    return () => ctx.revert();
  }, [introDone]);

  // Typing animation — runs once after intro finishes, skips completely for reduced motion
  useEffect(() => {
    if (!introDone) return undefined;

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) {
      setTypedCount(TOTAL_CHARS);
      return undefined;
    }

    let timeoutId;
    let index = 0;

    const tick = () => {
      index += 1;
      setTypedCount(index);
      if (index < TOTAL_CHARS) {
        const delay = index < 18 ? 32 : 24 + Math.random() * 18;
        timeoutId = window.setTimeout(tick, delay);
      }
    };

    timeoutId = window.setTimeout(tick, 320);
    return () => window.clearTimeout(timeoutId);
  }, [introDone]);

  const lineNumbers = useMemo(() => [1, 2, 3, 4, 5, 6], []);

  const handleViewProjects = () => {
    document.getElementById('projects')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative flex min-h-screen w-full items-center overflow-hidden pt-28 pb-20 lg:pt-24 lg:pb-16"
      style={{ backgroundColor: isDark ? '#111923' : '#f4f1ec' }}
    >
      {/* Faint background grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: isDark
            ? 'linear-gradient(to right, rgba(245, 245, 245, 0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(245, 245, 245, 0.035) 1px, transparent 1px)'
            : 'linear-gradient(to right, rgba(21, 25, 33, 0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(21, 25, 33, 0.045) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
          maskImage:
            'radial-gradient(ellipse 85% 75% at 50% 45%, #000 35%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 85% 75% at 50% 45%, #000 35%, transparent 100%)',
        }}
      />

      {/* Soft orange ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[8%] h-[420px] w-[420px] rounded-full blur-[120px] sm:h-[520px] sm:w-[520px]"
        style={{
          background: isDark
            ? 'radial-gradient(circle, rgba(255, 122, 61, 0.16) 0%, rgba(255, 79, 139, 0.07) 45%, transparent 72%)'
            : 'radial-gradient(circle, rgba(255, 122, 61, 0.14) 0%, rgba(255, 79, 139, 0.05) 45%, transparent 72%)',
        }}
      />

      {/* Two-column content container */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1320px] grid-cols-1 items-center gap-12 px-6 md:px-12 lg:grid-cols-12 lg:gap-14 lg:px-16">
        {/* Left Column: Intro + Role + CTA Buttons */}
        <div className="flex flex-col items-start lg:col-span-6">
          <div className="hero-stagger flex items-center gap-3">
            <span className="h-px w-8 accent-line" />
            <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-muted">
              Available for opportunities
            </span>
          </div>

          <h1 className="hero-stagger hero-title mt-5 text-[clamp(3rem,7.2vw,6.2rem)] font-bold uppercase text-primary">
            I&apos;M SUJITH
          </h1>

          <p
            className="hero-stagger mt-5 font-mono text-[15px] font-medium tracking-[0.08em] sm:text-[17px] md:text-[18px]"
            style={{ color: isDark ? '#d7dee8' : '#3a4250' }}
          >
            Full Stack Developer
            <span className="mx-3" style={{ color: 'var(--accent-orange)' }}>
              |
            </span>
            PHP &amp; MERN
          </p>

          <div className="hero-stagger mt-9 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={handleViewProjects}
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#ff7a3d] to-[#ff4f8b] px-7 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.16em] text-white shadow-[0_10px_28px_rgba(255,100,80,0.28)] transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_14px_34px_rgba(255,100,80,0.38)]"
            >
              View projects
              <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </button>

            <a
              href="/Sujith_S_Resume.pdf"
              download="Sujith_S_Resume.pdf"
              className="group inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] px-7 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.16em] text-primary transition-all duration-300 hover:border-[var(--accent-orange)] hover:bg-[var(--surface)]"
            >
              <Download className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
              Download CV
            </a>
          </div>
        </div>

        {/* Right Column: Typing Code Editor Window */}
        <div className="hero-editor-wrap w-full lg:col-span-6">
          <div
            className="overflow-hidden rounded-2xl border shadow-2xl transition-colors duration-500"
            style={{
              backgroundColor: isDark ? '#0b1119' : '#fbfaf7',
              borderColor: isDark
                ? 'rgba(245, 245, 245, 0.1)'
                : 'rgba(21, 25, 33, 0.12)',
              boxShadow: isDark
                ? '0 28px 80px rgba(0, 0, 0, 0.45), 0 0 0 1px rgba(255, 122, 61, 0.06)'
                : '0 24px 60px rgba(21, 25, 33, 0.12)',
            }}
          >
            {/* Editor title bar + sujith.js tab */}
            <div
              className="flex items-center justify-between border-b px-4 py-3"
              style={{
                backgroundColor: isDark
                  ? 'rgba(17, 25, 35, 0.88)'
                  : 'rgba(236, 231, 223, 0.72)',
                borderColor: isDark
                  ? 'rgba(245, 245, 245, 0.08)'
                  : 'rgba(21, 25, 33, 0.09)',
              }}
            >
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2" aria-hidden="true">
                  <span className="h-3 w-3 rounded-full bg-[#ff5f57]/90" />
                  <span className="h-3 w-3 rounded-full bg-[#febc2e]/90" />
                  <span className="h-3 w-3 rounded-full bg-[#28c840]/90" />
                </div>

                <div
                  className="flex items-center gap-2 rounded-t-md border-b-2 px-3 py-1 font-mono text-xs"
                  style={{
                    borderColor: 'var(--accent-orange)',
                    color: isDark ? '#f5f5f5' : '#151921',
                    backgroundColor: isDark
                      ? 'rgba(255, 255, 255, 0.04)'
                      : 'rgba(255, 255, 255, 0.65)',
                  }}
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: '#f5b726' }}
                  />
                  <span>sujith.js</span>
                </div>
              </div>

              <span className="hidden font-mono text-[10px] uppercase tracking-[0.18em] text-muted sm:inline">
                JavaScript
              </span>
            </div>

            {/* Editor code body */}
            <div className="flex min-h-[212px] overflow-x-auto px-4 py-6 sm:min-h-[228px] sm:px-6">
              {/* Line numbers */}
              <div
                aria-hidden="true"
                className="mr-4 select-none text-right font-mono text-[13px] leading-[1.9] sm:mr-5 sm:text-[14px]"
                style={{
                  color: isDark
                    ? 'rgba(167, 173, 183, 0.35)'
                    : 'rgba(78, 86, 101, 0.45)',
                }}
              >
                {lineNumbers.map((num) => (
                  <div key={num}>{num}</div>
                ))}
              </div>

              {/* Typed highlighted code */}
              <pre
                className="m-0 flex-1 font-mono text-[13px] leading-[1.9] sm:text-[14px]"
                aria-label='const developer = { name: "Sujith S", experience: "3 years with PHP", learning: "MERN stack", skills: ["PHP", "MySQL", "React", "Node.js", "MongoDB"] };'
              >
                <code>
                  {renderHighlightedCode(typedCount, isDark)}
                  <span
                    aria-hidden="true"
                    className="editor-cursor ml-[1px] inline-block h-[1.15em] w-[2px] align-middle"
                    style={{ backgroundColor: 'var(--accent-orange)' }}
                  />
                </code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
