import { motion, useReducedMotion } from 'framer-motion';
import { ReactNode } from 'react';

export const EASE = [0.22, 1, 0.36, 1] as const;

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  x?: number;
  once?: boolean;
  amount?: number;
}

/** Scroll-triggered fade/slide reveal. Falls back to static content with reduced motion. */
export default function Reveal({ children, className, delay = 0, y = 26, x = 0, once = true, amount = 0.2 }: RevealProps) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once, amount }}
      transition={{ duration: 0.75, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}
