import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export const BackToTop: React.FC = () => {
  const [visible, setVisible] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.scrollY > 280 : false
  );
  const [footerInView, setFooterInView] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 280);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const footer = document.querySelector('footer[role="contentinfo"]');
    if (!footer || typeof IntersectionObserver === 'undefined') {
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        setFooterInView(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  const scrollToTop = () => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  const shouldShow = visible && !footerInView;

  return (
    <AnimatePresence>
      {shouldShow && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          aria-label="Revenir en haut de page"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 14 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="btn-pill fixed right-4 bottom-4 z-[150] px-3 py-2 text-xs shadow-[0_14px_34px_-12px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:right-7 sm:bottom-7 sm:px-4"
          style={{
            background: 'rgba(18, 12, 8, 0.82)',
            borderColor: 'rgba(255, 255, 255, 0.2)',
          }}
        >
          <span className="hidden sm:inline">Haut de page</span>
          <span aria-hidden="true">↑</span>
        </motion.button>
      )}
    </AnimatePresence>
  );
};
