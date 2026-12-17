import { ReactNode } from 'react';
import { ArrowLeft } from 'lucide-react';
import { motion, type Variants } from 'framer-motion';

interface PageIntroProps {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  compact?: boolean;
  back?: { label: string; onClick: () => void };
}

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.04 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

/** Deep-green opening band shared by all interior pages. */
export default function PageIntro({ eyebrow, title, description, children, compact = false, back }: PageIntroProps) {
  return (
    <section className="relative overflow-hidden bg-pine-deep text-cream">
      <div className="dotgrid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <motion.div
        className="pointer-events-none absolute -right-40 -top-48 h-[460px] w-[460px] rounded-full bg-citrus/15 blur-3xl"
        aria-hidden="true"
        animate={{ scale: [1, 1.15, 1], opacity: [0.8, 1, 0.8] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />
      <div
        className="pointer-events-none absolute -bottom-40 -left-24 h-[360px] w-[360px] rounded-full bg-sage/15 blur-3xl"
        aria-hidden="true"
      />
      <motion.div
        className={`wrap relative ${compact ? 'py-10 sm:py-14' : 'py-16 sm:py-24'}`}
        variants={container}
        initial="hidden"
        animate="show"
      >
        {back && (
          <motion.button
            variants={item}
            onClick={back.onClick}
            className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-cream/70 transition-colors hover:text-citrus"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{back.label}</span>
          </motion.button>
        )}
        <motion.p variants={item} className="eyebrow text-cream/80">
          {eyebrow}
        </motion.p>
        <motion.h1
          variants={item}
          className={`mt-5 max-w-4xl font-display font-medium tracking-[-0.02em] ${
            compact ? 'text-3xl leading-[1.08] sm:text-5xl' : 'text-4xl leading-[1.02] sm:text-6xl'
          }`}
        >
          {title}
        </motion.h1>
        {description && (
          <motion.p variants={item} className="mt-6 max-w-2xl text-base leading-relaxed text-cream/80 sm:text-lg">
            {description}
          </motion.p>
        )}
        {children && (
          <motion.div variants={item} className="mt-8">
            {children}
          </motion.div>
        )}
      </motion.div>
    </section>
  );
}
