import { CSSProperties, ReactNode } from 'react';
import { ArrowLeft } from 'lucide-react';

interface PageIntroProps {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  compact?: boolean;
  back?: { label: string; onClick: () => void };
}

/** Deep-green opening band shared by all interior pages. */
export default function PageIntro({ eyebrow, title, description, children, compact = false, back }: PageIntroProps) {
  const delay = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties;

  return (
    <section className="relative overflow-hidden bg-pine-deep text-cream">
      <div className="dotgrid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -right-40 -top-48 h-[460px] w-[460px] rounded-full bg-citrus/15 blur-3xl"
        aria-hidden="true"
      />
      <div className={`wrap relative ${compact ? 'py-10 sm:py-14' : 'py-16 sm:py-24'}`}>
        {back && (
          <button
            onClick={back.onClick}
            className="reveal mb-8 inline-flex items-center gap-2 text-sm font-medium text-cream/70 transition-colors hover:text-citrus"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{back.label}</span>
          </button>
        )}
        <p className="reveal eyebrow text-cream/80">{eyebrow}</p>
        <h1
          className={`reveal mt-5 max-w-4xl font-display font-medium tracking-[-0.02em] ${
            compact ? 'text-3xl leading-[1.08] sm:text-5xl' : 'text-4xl leading-[1.02] sm:text-6xl'
          }`}
          style={delay(80)}
        >
          {title}
        </h1>
        {description && (
          <p className="reveal mt-6 max-w-2xl text-base leading-relaxed text-cream/80 sm:text-lg" style={delay(160)}>
            {description}
          </p>
        )}
        {children && (
          <div className="reveal mt-8" style={delay(240)}>
            {children}
          </div>
        )}
      </div>
    </section>
  );
}
