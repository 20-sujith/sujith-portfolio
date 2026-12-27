import React, { useEffect, useRef, useState } from 'react';

const NORMAL_SIZE = 18;
const EXPANDED_SIZE = 46;
const LERP_FACTOR = 0.16;

const INTERACTIVE_SELECTOR =
  'header a, header button, nav a, nav button, button, [role="button"], .project-card';

function shouldDisableCursor() {
  if (typeof window === 'undefined') return true;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const isTouchOnly = window.matchMedia('(pointer: coarse)').matches && !hasFinePointer;
  return reducedMotion || isTouchOnly || !hasFinePointer;
}

export default function CursorBubble() {
  const [disabled, setDisabled] = useState(shouldDisableCursor);
  const bubbleRef = useRef(null);

  useEffect(() => {
    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pointerMq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const coarseMq = window.matchMedia('(pointer: coarse)');

    const updateDisabled = () => setDisabled(shouldDisableCursor());
    motionMq.addEventListener('change', updateDisabled);
    pointerMq.addEventListener('change', updateDisabled);
    coarseMq.addEventListener('change', updateDisabled);

    return () => {
      motionMq.removeEventListener('change', updateDisabled);
      pointerMq.removeEventListener('change', updateDisabled);
      coarseMq.removeEventListener('change', updateDisabled);
    };
  }, []);

  useEffect(() => {
    if (disabled) return;

    const el = bubbleRef.current;
    if (!el) return;

    const target = { x: -100, y: -100 };
    const current = { x: -100, y: -100 };
    let hasMoved = false;
    let visible = false;
    let expanded = false;
    let rafId = null;

    const applyVisibility = (isVisible) => {
      visible = isVisible;
      el.style.opacity = isVisible ? '1' : '0';
    };

    const applySize = (isExpanded) => {
      expanded = isExpanded;
      const size = isExpanded ? EXPANDED_SIZE : NORMAL_SIZE;
      el.style.width = `${size}px`;
      el.style.height = `${size}px`;
    };

    const animate = () => {
      current.x += (target.x - current.x) * LERP_FACTOR;
      current.y += (target.y - current.y) * LERP_FACTOR;

      el.style.transform = `translate3d(${current.x}px, ${current.y}px, 0) translate(-50%, -50%)`;
      rafId = window.requestAnimationFrame(animate);
    };

    const onMouseMove = (e) => {
      target.x = e.clientX;
      target.y = e.clientY;

      if (!hasMoved) {
        current.x = e.clientX;
        current.y = e.clientY;
        hasMoved = true;
      }

      if (!visible) {
        applyVisibility(true);
      }

      const hovered =
        e.target instanceof Element ? Boolean(e.target.closest(INTERACTIVE_SELECTOR)) : false;
      if (hovered !== expanded) {
        applySize(hovered);
      }
    };

    const onMouseOut = (e) => {
      if (!e.relatedTarget && e.target === document.documentElement) {
        applyVisibility(false);
      }
    };

    const onMouseLeave = () => {
      applyVisibility(false);
    };

    const onBlur = () => {
      applyVisibility(false);
    };

    const onPointerDown = (e) => {
      if (e.pointerType === 'touch') {
        applyVisibility(false);
      }
    };

    document.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseout', onMouseOut);
    window.addEventListener('blur', onBlur);
    window.addEventListener('pointerdown', onPointerDown, { passive: true });

    rafId = window.requestAnimationFrame(animate);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseout', onMouseOut);
      window.removeEventListener('blur', onBlur);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, [disabled]);

  if (disabled) return null;

  return (
    <div
      ref={bubbleRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: `${NORMAL_SIZE}px`,
        height: `${NORMAL_SIZE}px`,
        borderRadius: '9999px',
        backgroundColor: '#ece4da',
        mixBlendMode: 'difference',
        pointerEvents: 'none',
        zIndex: 9999,
        opacity: 0,
        transform: 'translate3d(-100px, -100px, 0) translate(-50%, -50%)',
        transition:
          'width 0.24s cubic-bezier(0.22, 1, 0.36, 1), height 0.24s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.2s ease',
        willChange: 'transform, width, height, opacity',
      }}
    />
  );
}
