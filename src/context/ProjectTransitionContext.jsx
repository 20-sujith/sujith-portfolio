import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useReducedMotion } from 'motion/react';
import Curtain, {
  CURTAIN_WIPE_MS,
  INTRO_HOLD_MS,
  PAGE_HOLD_MS,
} from '../components/Curtain';

const ProjectTransitionContext = createContext(null);

const INTRO_PLAYED_KEY = 'sujith-intro-played';
const SCROLL_STORAGE_KEY = 'portfolio-home-scroll-y';
const SHOULD_RESTORE_KEY = 'portfolio-restore-scroll';

// Reduced motion fade durations (simple fade instead of curtain wipe)
const REDUCED_FADE_MS = 240;
const REDUCED_INTRO_HOLD_MS = 500;

function shouldPlayIntroOnMount() {
  if (typeof window === 'undefined') return false;
  try {
    return window.sessionStorage.getItem(INTRO_PLAYED_KEY) !== '1';
  } catch {
    return false;
  }
}

export function ProjectTransitionProvider({ children }) {
  const navigate = useNavigate();
  const location = useLocation();
  const shouldReduceMotion = Boolean(useReducedMotion());

  const [playIntro] = useState(shouldPlayIntroOnMount);
  const [introDone, setIntroDone] = useState(() => !playIntro);

  const [curtainState, setCurtainState] = useState(() =>
    playIntro
      ? {
          visible: true,
          phase: 'holding',
          label: 'SUJITH.',
          index: '',
          isBrand: true,
        }
      : {
          visible: false,
          phase: 'idle',
          label: '',
          index: '',
          isBrand: false,
        }
  );

  const isAnimatingRef = useRef(playIntro);
  const timersRef = useRef([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  // First-load intro curtain: starts covered showing "SUJITH."
  // After 0.8s, wipes upward and off (0.5s) -> total 1.3s (< 1.5s), plays once per visit.
  useEffect(() => {
    if (!playIntro) return;

    try {
      window.sessionStorage.setItem(INTRO_PLAYED_KEY, '1');
    } catch {
      // Ignore storage errors
    }

    isAnimatingRef.current = true;
    const holdMs = shouldReduceMotion ? REDUCED_INTRO_HOLD_MS : INTRO_HOLD_MS;
    const exitMs = shouldReduceMotion ? REDUCED_FADE_MS : CURTAIN_WIPE_MS;

    const t1 = window.setTimeout(() => {
      setCurtainState((prev) => ({ ...prev, phase: 'exiting' }));
      // Begin revealing hero/navbar right as the curtain clears off screen
      const tReveal = window.setTimeout(() => {
        setIntroDone(true);
      }, Math.round(exitMs * 0.72));

      const t2 = window.setTimeout(() => {
        setCurtainState({
          visible: false,
          phase: 'idle',
          label: '',
          index: '',
          isBrand: false,
        });
        setIntroDone(true);
        isAnimatingRef.current = false;
      }, exitMs);

      timersRef.current.push(tReveal, t2);
    }, holdMs);

    timersRef.current.push(t1);

    return () => {
      clearTimers();
    };
  }, [playIntro, shouldReduceMotion, clearTimers]);

  const saveHomeScroll = useCallback(() => {
    if (typeof window === 'undefined') return;
    try {
      window.sessionStorage.setItem(SCROLL_STORAGE_KEY, String(window.scrollY));
      window.sessionStorage.setItem(SHOULD_RESTORE_KEY, '1');
    } catch {
      // Ignore storage errors
    }
  }, []);

  const clearHomeScrollRestore = useCallback(() => {
    if (typeof window === 'undefined') return;
    try {
      window.sessionStorage.removeItem(SHOULD_RESTORE_KEY);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const consumeHomeScroll = useCallback(() => {
    if (typeof window === 'undefined') return null;
    try {
      const shouldRestore = window.sessionStorage.getItem(SHOULD_RESTORE_KEY);
      if (shouldRestore !== '1') return null;
      window.sessionStorage.removeItem(SHOULD_RESTORE_KEY);
      const raw = window.sessionStorage.getItem(SCROLL_STORAGE_KEY);
      const parsed = raw !== null ? Number(raw) : NaN;
      return Number.isFinite(parsed) ? parsed : null;
    } catch {
      return null;
    }
  }, []);

  /**
   * Run the reusable Curtain wipe for page changes:
   * rises 0.5s (orange layer leading) -> swaps route & scroll while covered -> exits upward 0.5s.
   * Blocks double clicks while animating.
   */
  const navigateWithTransition = useCallback(
    (
      to,
      {
        label = '',
        index = '',
        isBrand = false,
        saveScroll = false,
        restoreScroll = false,
        scrollTop = true,
      } = {}
    ) => {
      // Block double clicks or triggers while any curtain animation is running
      if (isAnimatingRef.current) return;
      isAnimatingRef.current = true;
      clearTimers();

      if (saveScroll && location.pathname === '/') {
        saveHomeScroll();
      }

      if (restoreScroll) {
        try {
          window.sessionStorage.setItem(SHOULD_RESTORE_KEY, '1');
        } catch {
          // Ignore storage errors
        }
      } else {
        clearHomeScrollRestore();
      }

      const enterMs = shouldReduceMotion ? REDUCED_FADE_MS : CURTAIN_WIPE_MS;
      const holdMs = shouldReduceMotion ? 100 : PAGE_HOLD_MS;
      const exitMs = shouldReduceMotion ? REDUCED_FADE_MS : CURTAIN_WIPE_MS;

      setCurtainState({
        visible: true,
        phase: 'entering',
        label,
        index,
        isBrand,
      });

      const t1 = window.setTimeout(() => {
        // Curtain fully covers viewport — switch route and handle scroll hidden behind it
        if (location.pathname !== to) {
          navigate(to);
        }

        if (restoreScroll) {
          // If already on '/', scroll immediately; otherwise HomePage restores from sessionStorage
          if (location.pathname === to) {
            const y = consumeHomeScroll();
            if (y !== null) {
              window.scrollTo({ top: y, behavior: 'instant' });
            }
          }
        } else if (scrollTop) {
          window.scrollTo({ top: 0, behavior: 'instant' });
        }

        setCurtainState((prev) => ({ ...prev, phase: 'holding' }));

        const t2 = window.setTimeout(() => {
          setCurtainState((prev) => ({ ...prev, phase: 'exiting' }));

          const t3 = window.setTimeout(() => {
            setCurtainState({
              visible: false,
              phase: 'idle',
              label: '',
              index: '',
              isBrand: false,
            });
            isAnimatingRef.current = false;
          }, exitMs);

          timersRef.current.push(t3);
        }, holdMs);

        timersRef.current.push(t2);
      }, enterMs);

      timersRef.current.push(t1);
    },
    [
      clearHomeScrollRestore,
      clearTimers,
      consumeHomeScroll,
      location.pathname,
      navigate,
      saveHomeScroll,
      shouldReduceMotion,
    ]
  );

  const navigateBackToProjects = useCallback(() => {
    navigateWithTransition('/', {
      label: 'Projects',
      restoreScroll: true,
      scrollTop: false,
    });
  }, [navigateWithTransition]);

  const navigateHomeLogo = useCallback(() => {
    navigateWithTransition('/', {
      label: 'SUJITH.',
      isBrand: true,
      restoreScroll: false,
      scrollTop: true,
    });
  }, [navigateWithTransition]);

  const navigateToHomeSection = useCallback(
    (sectionId) => {
      if (isAnimatingRef.current) return;
      clearHomeScrollRestore();

      if (location.pathname === '/') {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({
            behavior: shouldReduceMotion ? 'auto' : 'smooth',
            block: 'start',
          });
        }
        return;
      }
      navigate('/', { state: { scrollTo: sectionId } });
    },
    [clearHomeScrollRestore, location.pathname, navigate, shouldReduceMotion]
  );

  return (
    <ProjectTransitionContext.Provider
      value={{
        introDone,
        navigateWithTransition,
        navigateBackToProjects,
        navigateHomeLogo,
        navigateToHomeSection,
        saveHomeScroll,
        consumeHomeScroll,
      }}
    >
      {children}

      {/* Single reusable Curtain component used for intro and all page transitions */}
      <Curtain
        visible={curtainState.visible}
        phase={curtainState.phase}
        label={curtainState.label}
        index={curtainState.index}
        isBrand={curtainState.isBrand}
        reducedMotion={shouldReduceMotion}
      />
    </ProjectTransitionContext.Provider>
  );
}

export function useProjectTransition() {
  const ctx = useContext(ProjectTransitionContext);
  if (!ctx) {
    throw new Error('useProjectTransition must be used within ProjectTransitionProvider');
  }
  return ctx;
}
