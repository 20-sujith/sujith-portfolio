import React from 'react';
import { AnimatePresence, motion } from 'motion/react';

export const CURTAIN_EASE = [0.76, 0, 0.24, 1];
export const INTRO_HOLD_MS = 800;
export const CURTAIN_WIPE_MS = 500;
export const PAGE_HOLD_MS = 160;

// Layered orange + navy timings that each finish cleanly within 0.5s
const ORANGE_LEAD_DELAY = 0;
const NAVY_FOLLOW_DELAY = 0.06;
const LAYER_DURATION = 0.44; // 0.06 + 0.44 = 0.50s

const REDUCED_FADE_S = 0.24;

function BrandMark({ text }) {
  const hasTrailingDot = text.endsWith('.');
  const base = hasTrailingDot ? text.slice(0, -1) : text;

  return (
    <span className="font-sans text-4xl font-bold tracking-[0.16em] text-[#f5f5f5] sm:text-5xl md:text-6xl">
      {base}
      {hasTrailingDot && (
        <span style={{ color: '#ff7a3d' }}>.</span>
      )}
    </span>
  );
}

/**
 * Reusable full-screen Curtain component used for both:
 * 1) First-load intro ("SUJITH." held 0.8s, wiped upward in 0.5s)
 * 2) Route transitions (rises 0.5s with orange layer leading, shows label while covered, exits upward 0.5s)
 *
 * Uses a simple opacity fade when prefers-reduced-motion is enabled.
 */
export default function Curtain({
  visible,
  phase, // 'idle' | 'entering' | 'holding' | 'exiting'
  label = 'SUJITH.',
  index = '',
  isBrand = false,
  reducedMotion = false,
}) {
  if (reducedMotion) {
    const isShown = phase === 'entering' || phase === 'holding';
    return (
      <AnimatePresence>
        {visible && (
          <motion.div
            key="curtain-reduced"
            aria-hidden="true"
            initial={{ opacity: phase === 'holding' ? 1 : 0 }}
            animate={{ opacity: isShown ? 1 : 0 }}
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
            transition={{ duration: REDUCED_FADE_S, ease: 'easeInOut' }}
            className="pointer-events-auto fixed inset-0 z-[100] flex flex-col items-center justify-center px-6 text-center select-none"
            style={{ backgroundColor: '#0b121c' }}
          >
            {index && !isBrand && (
              <p
                className="font-mono text-[11px] uppercase tracking-[0.28em]"
                style={{ color: '#ff7a3d' }}
              >
                Case Study {index}
              </p>
            )}
            <div className={index && !isBrand ? 'mt-3' : ''}>
              {isBrand ? (
                <BrandMark text={label} />
              ) : (
                <p className="max-w-3xl font-sans text-2xl font-bold tracking-tight text-[#f5f5f5] sm:text-4xl md:text-5xl">
                  {label}
                </p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    );
  }

  // Layer vertical position targets & timing
  const isEntering = phase === 'entering';
  const isExiting = phase === 'exiting';

  const getOrangeY = () => {
    if (isEntering || phase === 'holding') return '0%';
    if (isExiting) return '-100%';
    return '100%';
  };

  const getNavyY = () => {
    if (isEntering || phase === 'holding') return '0%';
    if (isExiting) return '-100%';
    return '100%';
  };

  // On enter: orange leads (delay 0), navy follows (delay 0.06) -> finishes at 0.50s
  // On exit:  navy exits first (delay 0), orange trails slightly (delay 0.06) -> finishes at 0.50s
  const orangeTransition = isEntering
    ? { duration: LAYER_DURATION, delay: ORANGE_LEAD_DELAY, ease: CURTAIN_EASE }
    : isExiting
      ? { duration: LAYER_DURATION, delay: NAVY_FOLLOW_DELAY, ease: CURTAIN_EASE }
      : { duration: 0 };

  const navyTransition = isEntering
    ? { duration: LAYER_DURATION, delay: NAVY_FOLLOW_DELAY, ease: CURTAIN_EASE }
    : isExiting
      ? { duration: LAYER_DURATION, delay: ORANGE_LEAD_DELAY, ease: CURTAIN_EASE }
      : { duration: 0 };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="curtain-wipe"
          aria-hidden="true"
          exit={{ opacity: 0, transition: { duration: 0 } }}
          className="pointer-events-auto fixed inset-0 z-[100] overflow-hidden select-none"
        >
          {/* Thin orange depth layer */}
          <motion.div
            initial={{ y: phase === 'holding' ? '0%' : '100%' }}
            animate={{ y: getOrangeY() }}
            transition={orangeTransition}
            className="absolute inset-0 will-change-transform"
            style={{
              background: 'linear-gradient(180deg, #ff7a3d 0%, #f05a28 100%)',
            }}
          />

          {/* Main dark navy curtain panel */}
          <motion.div
            initial={{ y: phase === 'holding' ? '0%' : '100%' }}
            animate={{ y: getNavyY() }}
            transition={navyTransition}
            className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center will-change-transform"
            style={{ backgroundColor: '#0b121c' }}
          >
            {/* Subtle crisp orange edge line for extra depth */}
            <div
              className="absolute bottom-0 left-0 right-0 h-[3px]"
              style={{
                background: 'linear-gradient(90deg, #ff7a3d, #ff4f8b)',
              }}
            />

            <motion.div
              initial={{ opacity: phase === 'holding' ? 1 : 0, y: phase === 'holding' ? 0 : 12 }}
              animate={{
                opacity: isExiting ? 0 : 1,
                y: isExiting ? -12 : 0,
              }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="max-w-3xl"
            >
              {index && !isBrand && (
                <p
                  className="font-mono text-[11px] uppercase tracking-[0.28em]"
                  style={{ color: '#ff7a3d' }}
                >
                  Case Study {index}
                </p>
              )}

              <div className={index && !isBrand ? 'mt-3' : ''}>
                {isBrand ? (
                  <BrandMark text={label} />
                ) : (
                  <p className="font-sans text-2xl font-bold tracking-tight text-[#f5f5f5] sm:text-4xl md:text-5xl">
                    {label}
                  </p>
                )}
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
