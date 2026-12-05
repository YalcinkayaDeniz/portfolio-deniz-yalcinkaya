import React, { useEffect, useRef, useState } from 'react';

const PRELOADER_STORAGE_KEY = 'dy_preloader_done';
const PRELOADER_DURATION_MS = 650;
const FADEOUT_DURATION_MS = 220;

export interface PreloaderProps {
  onComplete?: () => void;
}

function shouldSkipPreloader(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    if (window.sessionStorage.getItem(PRELOADER_STORAGE_KEY) === '1') {
      return true;
    }
  } catch {
    // Ignore storage access errors in restricted browsing contexts.
  }
  if (
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    return true;
  }
  return false;
}

function markPreloaderDone(): void {
  try {
    window.sessionStorage.setItem(PRELOADER_STORAGE_KEY, '1');
  } catch {
    // Ignore storage access errors.
  }
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [skipped] = useState<boolean>(() => shouldSkipPreloader());
  const [progress, setProgress] = useState<number>(skipped ? 100 : 0);
  const [isFading, setIsFading] = useState<boolean>(false);
  const [isMounted, setIsMounted] = useState<boolean>(!skipped);
  const completedRef = useRef<boolean>(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    const notifyComplete = () => {
      if (completedRef.current) return;
      completedRef.current = true;
      markPreloaderDone();
      onCompleteRef.current?.();
    };

    if (skipped) {
      notifyComplete();
      return;
    }

    let rafId = 0;
    let fadeTimer = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(elapsed / PRELOADER_DURATION_MS, 1);
      // Smooth ease-out cubic progression from 00 to 100
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setProgress(100);
        setIsFading(true);
        notifyComplete();
        fadeTimer = window.setTimeout(() => {
          setIsMounted(false);
        }, FADEOUT_DURATION_MS);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      if (fadeTimer) window.clearTimeout(fadeTimer);
    };
  }, [skipped]);

  if (!isMounted) {
    return null;
  }

  const formattedCount = String(progress).padStart(2, '0');

  return (
    <div
      aria-hidden={isFading}
      role="status"
      aria-label="Chargement du portfolio"
      className={`fixed inset-0 z-[500] flex flex-col items-center justify-center bg-[var(--bg)] px-6 transition-opacity duration-200 ease-out ${
        isFading ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      {/* Subtle warm radial glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(213, 122, 42, 0.14) 0%, rgba(122, 31, 43, 0.06) 36%, rgba(7, 5, 4, 0) 68%)',
        }}
      />

      <div className="relative flex flex-col items-center gap-6">
        {/* Geometric DY monogram */}
        <div className="glass plaque-ring relative flex h-20 w-20 items-center justify-center rounded-2xl">
          <svg
            viewBox="0 0 64 64"
            className="h-12 w-12"
            fill="none"
            aria-hidden="true"
          >
            {/* Precision outer frame ticks */}
            <path
              d="M10 16V10H16M48 10H54V16M54 48V54H48M16 54H10V48"
              stroke="#e2c08a"
              strokeWidth="1.5"
              strokeOpacity="0.65"
              strokeLinecap="square"
            />
            {/* Geometric D */}
            <path
              d="M16 18H25.5C31.5 18 35.5 22.2 35.5 32C35.5 41.8 31.5 46 25.5 46H16V18Z"
              stroke="#ffffff"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            {/* Geometric Y */}
            <path
              d="M36.5 18L44.5 31.5M52.5 18L44.5 31.5M44.5 31.5V46"
              stroke="#d57a2a"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Identity micro-label */}
        <div className="flex flex-col items-center gap-2 text-center">
          <span className="micro-label text-[0.7rem] tracking-[0.22em] text-[#bcb6ad]">
            YALCINKAYA DENIZ · GEII AII
          </span>

          {/* Smooth 00 -> 100 counter in Space Grotesk */}
          <div className="flex items-baseline gap-1.5 font-display">
            <span className="text-4xl font-medium tabular-nums tracking-tight text-white sm:text-5xl">
              {formattedCount}
            </span>
            <span className="text-sm font-medium text-[#d57a2a]">%</span>
          </div>
        </div>

        {/* Precision hairline progress bar */}
        <div className="h-[2px] w-44 overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full transition-[width] duration-75 ease-out"
            style={{
              width: `${progress}%`,
              background:
                'linear-gradient(90deg, #c66320 0%, #d57a2a 55%, #e2c08a 100%)',
            }}
          />
        </div>
      </div>
    </div>
  );
};
