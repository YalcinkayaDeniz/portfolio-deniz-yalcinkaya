import React from 'react';

const GRAIN_SVG_DATA_URI =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180' viewBox='0 0 180 180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E\")";

export const AmbientBackdrop: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#070504]"
    >
      {/* Blob 1 : Cuivre / Ambre chaud (haut gauche) */}
      <div
        className="ambient-blob-1 absolute -top-[18%] -left-[12%] h-[68vmax] w-[68vmax] rounded-full opacity-55"
        style={{
          background:
            'radial-gradient(circle at 42% 42%, var(--m1) 0%, var(--m3) 34%, transparent 70%)',
          filter: 'blur(90px)',
          mixBlendMode: 'screen',
        }}
      />

      {/* Blob 2 : Bordeaux profond / Cuivre (droite) */}
      <div
        className="ambient-blob-2 absolute top-[14%] -right-[16%] h-[64vmax] w-[64vmax] rounded-full opacity-50"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, var(--m2) 0%, var(--m4) 38%, transparent 72%)',
          filter: 'blur(96px)',
          mixBlendMode: 'screen',
        }}
      />

      {/* Blob 3 : Ambre doré (bas centre) */}
      <div
        className="ambient-blob-3 absolute -bottom-[26%] left-[18%] h-[62vmax] w-[62vmax] rounded-full opacity-40"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, var(--m5) 0%, var(--m1) 32%, transparent 70%)',
          filter: 'blur(104px)',
          mixBlendMode: 'screen',
        }}
      />

      {/* Vignette radiale périphérique pour ancrer le contraste */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 85% 80% at 50% 45%, transparent 38%, rgba(7, 5, 4, 0.72) 82%, rgba(7, 5, 4, 0.94) 100%)',
        }}
      />

      {/* Overlay grain SVG fractal */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: GRAIN_SVG_DATA_URI,
          backgroundRepeat: 'repeat',
          backgroundSize: '180px 180px',
          opacity: 0.09,
          mixBlendMode: 'overlay',
        }}
      />
    </div>
  );
};
