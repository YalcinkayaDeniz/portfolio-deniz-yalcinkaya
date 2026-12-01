import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export interface RevealProps {
  children: React.ReactNode;
  /** Délai d'apparition en millisecondes (par ex. par pas de 80 ms : 0, 80, 160, 240). */
  delay?: number;
  /** Multiplicateur optionnel par pas de 80 ms (utilisé si `delay` n'est pas fourni). */
  step?: number;
  className?: string;
}

export const Reveal: React.FC<RevealProps> = ({
  children,
  delay,
  step = 0,
  className,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const delayMs = typeof delay === 'number' ? delay : step * 80;

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        duration: 0.55,
        delay: delayMs / 1000,
        ease: [0.16, 0.84, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
