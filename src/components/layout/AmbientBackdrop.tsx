import React from 'react';
import { useTheme } from '../../contexts/ThemeContext';

const GRAIN_SVG_DATA_URI =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180' viewBox='0 0 180 180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E\")";

export const AmbientBackdrop: React.FC = () => {
  const { theme } = useTheme();
  const isLight = theme === 'light';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-0 overflow-hidden transition-colors duration-300 ${
        isLight ? 'bg-[#f6f1e9]' : 'bg-[#070504]'
      }`}
    >
      {/* Blob 1 : Cuivre / Ambre chaud (haut gauche) */}
      <div
        className={`ambient-blob-1 absolute -top-[18%] -left-[12%] h-[68vmax] w-[68vmax] rounded-full ${
          isLight ? 'opacity-20' : 'opacity-55'
        }`}
        style={{
          background: isLight
            ? 'radial-gradient(circle at 42% 42%, #e6a972 0%, #f0c99d 36%, transparent 70%)'
            : 'radial-gradient(circle at 42% 42%, var(--m1) 0%, var(--m3) 34%, transparent 70%)',
          filter: 'blur(90px)',
          mixBlendMode: isLight ? 'multiply' : 'screen',
        }}
      />

      {/* Blob 2 : Bordeaux profond / Cuivre (droite) */}
      <div
        className={`ambient-blob-2 absolute top-[14%] -right-[16%] h-[64vmax] w-[64vmax] rounded-full ${
          isLight ? 'opacity-15' : 'opacity-50'
        }`}
        style={{
          background: isLight
            ? 'radial-gradient(circle at 50% 50%, #d99b82 0%, #ebd2c3 38%, transparent 72%)'
            : 'radial-gradient(circle at 50% 50%, var(--m2) 0%, var(--m4) 38%, transparent 72%)',
          filter: 'blur(96px)',
          mixBlendMode: isLight ? 'multiply' : 'screen',
        }}
      />

      {/* Blob 3 : Ambre doré (bas centre) */}
      <div
        className={`ambient-blob-3 absolute -bottom-[26%] left-[18%] h-[62vmax] w-[62vmax] rounded-full ${
          isLight ? 'opacity-20' : 'opacity-40'
        }`}
        style={{
          background: isLight
            ? 'radial-gradient(circle at 50% 50%, #e7bd84 0%, #f3dec0 34%, transparent 70%)'
            : 'radial-gradient(circle at 50% 50%, var(--m5) 0%, var(--m1) 32%, transparent 70%)',
          filter: 'blur(104px)',
          mixBlendMode: isLight ? 'multiply' : 'screen',
        }}
      />

      {/* Vignette radiale périphérique pour ancrer le contraste */}
      <div
        className="absolute inset-0"
        style={{
          background: isLight
            ? 'radial-gradient(ellipse 85% 80% at 50% 45%, transparent 45%, rgba(235, 224, 210, 0.45) 85%, rgba(226, 213, 196, 0.72) 100%)'
            : 'radial-gradient(ellipse 85% 80% at 50% 45%, transparent 38%, rgba(7, 5, 4, 0.72) 82%, rgba(7, 5, 4, 0.94) 100%)',
        }}
      />

      {/* Overlay grain SVG fractal */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: GRAIN_SVG_DATA_URI,
          backgroundRepeat: 'repeat',
          backgroundSize: '180px 180px',
          opacity: isLight ? 0.035 : 0.09,
          mixBlendMode: isLight ? 'multiply' : 'overlay',
        }}
      />
    </div>
  );
};
