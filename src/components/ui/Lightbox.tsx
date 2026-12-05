import React, { useCallback, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { UI_TEXT } from '../../data/i18n';
import type { ProjectImage } from '../../types/portfolio';

export interface LightboxProps {
  images: ProjectImage[];
  initialIndex?: number;
  onClose: () => void;
}

function formatCounter(index: number, total: number): string {
  const current = String(index + 1).padStart(2, '0');
  const count = String(total).padStart(2, '0');
  return `${current} / ${count}`;
}

export const Lightbox: React.FC<LightboxProps> = ({
  images,
  initialIndex = 0,
  onClose,
}) => {
  const { lang } = useLanguage();
  const t = UI_TEXT[lang].lightbox;
  const safeTotal = images.length;
  const clampedInitial =
    safeTotal > 0 ? Math.min(Math.max(initialIndex, 0), safeTotal - 1) : 0;

  const [currentIndex, setCurrentIndex] = useState<number>(clampedInitial);
  const [zoom, setZoom] = useState<number>(1);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [dragStart, setDragStart] = useState<{ x: number; y: number }>({
    x: 0,
    y: 0,
  });

  const resetZoom = useCallback(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }, []);

  const goPrev = useCallback(() => {
    if (safeTotal <= 1) return;
    setCurrentIndex((prev) => (prev - 1 + safeTotal) % safeTotal);
    resetZoom();
  }, [safeTotal, resetZoom]);

  const goNext = useCallback(() => {
    if (safeTotal <= 1) return;
    setCurrentIndex((prev) => (prev + 1) % safeTotal);
    resetZoom();
  }, [safeTotal, resetZoom]);

  const zoomIn = useCallback(() => {
    setZoom((prev) => Math.min(2, Number((prev + 0.5).toFixed(2))));
  }, []);

  const zoomOut = useCallback(() => {
    setZoom((prev) => {
      const next = Math.max(1, Number((prev - 0.5).toFixed(2)));
      if (next === 1) {
        setPan({ x: 0, y: 0 });
      }
      return next;
    });
  }, []);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        goPrev();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        goNext();
      } else if (event.key === '+' || event.key === '=') {
        event.preventDefault();
        zoomIn();
      } else if (event.key === '-') {
        event.preventDefault();
        zoomOut();
      } else if (event.key === '0') {
        event.preventDefault();
        resetZoom();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose, goPrev, goNext, zoomIn, zoomOut, resetZoom]);

  if (safeTotal === 0) {
    return null;
  }

  const activeImage = images[currentIndex] ?? images[0];

  const handleImageDoubleClick = () => {
    if (zoom > 1) {
      resetZoom();
    } else {
      setZoom(2);
    }
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (zoom <= 1) return;
    setIsDragging(true);
    setDragStart({ x: event.clientX - pan.x, y: event.clientY - pan.y });
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || zoom <= 1) return;
    setPan({
      x: event.clientX - dragStart.x,
      y: event.clientY - dragStart.y,
    });
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    setIsDragging(false);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`${t.viewerAria} — ${activeImage.caption}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22 }}
      className="keep-dark fixed inset-0 z-[300] flex flex-col justify-between bg-[#070504]/[0.94] p-4 text-white backdrop-blur-2xl sm:p-6"
      style={{ backgroundColor: 'rgba(7, 5, 4, 0.94)' }}
      onClick={onClose}
    >
      {/* Barre supérieure : compteur + contrôles zoom + fermer */}
      <div
        className="mx-auto flex w-full max-w-[1320px] items-center justify-between gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3">
          <span className="rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 font-display text-xs font-medium tracking-[0.18em] text-[#e2c08a]">
            {formatCounter(currentIndex, safeTotal)}
          </span>
          <span className="hidden text-xs text-[#928b81] sm:inline">
            {t.hints}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={zoomOut}
            disabled={zoom <= 1}
            aria-label={t.zoomOut}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/[0.06] text-white transition-colors hover:bg-white hover:text-black disabled:cursor-not-allowed disabled:opacity-35"
          >
            <ZoomOut className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={resetZoom}
            aria-label={t.resetZoom}
            className="flex h-10 items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.06] px-3.5 text-xs font-medium text-white transition-colors hover:bg-white hover:text-black"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>{zoom.toFixed(1).replace('.0', '')}×</span>
          </button>

          <button
            type="button"
            onClick={zoomIn}
            disabled={zoom >= 2}
            aria-label={t.zoomIn}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/[0.06] text-white transition-colors hover:bg-white hover:text-black disabled:cursor-not-allowed disabled:opacity-35"
          >
            <ZoomIn className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="ml-1 flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white text-black transition-transform hover:scale-105"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Zone centrale image + navigation gauche/droite */}
      <div
        className="relative mx-auto my-4 flex min-h-0 w-full max-w-[1320px] flex-1 items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        {safeTotal > 1 && (
          <button
            type="button"
            onClick={goPrev}
            aria-label={t.prevImg}
            className="absolute left-1 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#0e0906]/80 text-white backdrop-blur-md transition-all hover:border-white hover:bg-white hover:text-black sm:left-3"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
        )}

        <div
          onDoubleClick={handleImageDoubleClick}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className={`flex h-full w-full items-center justify-center overflow-hidden rounded-[28px] border border-white/15 bg-[#0d0907]/70 p-3 sm:p-6 ${
            zoom > 1
              ? isDragging
                ? 'cursor-grabbing'
                : 'cursor-grab'
              : 'cursor-zoom-in'
          }`}
        >
          <img
            src={activeImage.src}
            alt={activeImage.alt}
            draggable={false}
            style={{
              transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
              transition: isDragging
                ? 'none'
                : 'transform 0.28s cubic-bezier(0.22, 1, 0.36, 1)',
            }}
            className="max-h-[70vh] max-w-full select-none rounded-2xl object-contain shadow-[0_24px_64px_rgba(0,0,0,0.85)]"
          />
        </div>

        {safeTotal > 1 && (
          <button
            type="button"
            onClick={goNext}
            aria-label={t.nextImg}
            className="absolute right-1 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#0e0906]/80 text-white backdrop-blur-md transition-all hover:border-white hover:bg-white hover:text-black sm:right-3"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Légende technique en bas */}
      <div
        className="mx-auto flex w-full max-w-[1320px] flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="rounded-2xl border border-white/15 bg-white/[0.04] px-4 py-3 backdrop-blur-md sm:max-w-3xl">
          <p className="micro-label mb-1 text-[#e2c08a]">{t.captionLabel}</p>
          <p className="text-sm text-white/95">{activeImage.caption}</p>
        </div>

        {safeTotal > 1 && (
          <div className="flex items-center gap-2 overflow-x-auto py-1">
            {images.map((img, idx) => {
              const isCurrent = idx === currentIndex;
              return (
                <button
                  key={`${img.src}-${idx}`}
                  type="button"
                  onClick={() => {
                    setCurrentIndex(idx);
                    resetZoom();
                  }}
                  aria-label={`${t.showProofPrefix} ${idx + 1} : ${img.caption}`}
                  className={`h-12 w-16 shrink-0 overflow-hidden rounded-xl border transition-all ${
                    isCurrent
                      ? 'border-[#e2c08a] ring-2 ring-[#e2c08a]/40'
                      : 'border-white/15 opacity-55 hover:opacity-95'
                  }`}
                >
                  <img
                    src={img.src}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                </button>
              );
            })}
          </div>
        )}
      </div>
    </motion.div>
  );
};
