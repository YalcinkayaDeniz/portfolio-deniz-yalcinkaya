import React, { useEffect, useRef, useState } from 'react';

const HIDDEN_TARGET_SELECTOR = 'input, textarea, select, [contenteditable="true"]';
const INTERACTIVE_SELECTOR = 'a, button, [role="button"], .crow.sl, summary';

export const CustomCursor: React.FC = () => {
  const [enabled, setEnabled] = useState(false);
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const visibleRef = useRef(false);
  const hoveringInteractiveRef = useRef(false);
  const posRef = useRef({ x: -100, y: -100 });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) {
      return;
    }
    const mediaQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const updateEnabled = () => setEnabled(mediaQuery.matches);
    updateEnabled();

    mediaQuery.addEventListener('change', updateEnabled);
    return () => mediaQuery.removeEventListener('change', updateEnabled);
  }, []);

  useEffect(() => {
    if (!enabled) {
      return;
    }

    const updateElementTransform = () => {
      const el = cursorRef.current;
      if (!el) {
        return;
      }
      const { x, y } = posRef.current;
      const scale = hoveringInteractiveRef.current ? 1.28 : 1;
      const rotate = hoveringInteractiveRef.current ? 22 : 0;
      el.style.transform = `translate3d(${x - 10}px, ${y - 10}px, 0) scale(${scale}) rotate(${rotate}deg)`;
      el.style.opacity = visibleRef.current ? '1' : '0';
    };

    const handleMouseMove = (event: MouseEvent) => {
      posRef.current = { x: event.clientX, y: event.clientY };
      const target = event.target as HTMLElement | null;

      if (target && target.closest(HIDDEN_TARGET_SELECTOR)) {
        visibleRef.current = false;
      } else {
        visibleRef.current = true;
      }

      hoveringInteractiveRef.current = Boolean(
        target && target.closest(INTERACTIVE_SELECTOR)
      );

      updateElementTransform();
    };

    const handleMouseLeave = () => {
      visibleRef.current = false;
      updateElementTransform();
    };

    const handleMouseEnter = () => {
      visibleRef.current = true;
      updateElementTransform();
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', handleMouseLeave);
    document.documentElement.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.documentElement.removeEventListener(
        'mouseleave',
        handleMouseLeave
      );
      document.documentElement.removeEventListener(
        'mouseenter',
        handleMouseEnter
      );
    };
  }, [enabled]);

  if (!enabled) {
    return null;
  }

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="cstar"
      style={{
        opacity: 0,
        transform: 'translate3d(-100px, -100px, 0)',
      }}
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M12 1.5L14.4 9.6L22.5 12L14.4 14.4L12 22.5L9.6 14.4L1.5 12L9.6 9.6L12 1.5Z"
          fill="#e2c08a"
          stroke="#d57a2a"
          strokeWidth="0.8"
        />
      </svg>
    </div>
  );
};
