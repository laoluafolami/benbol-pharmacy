import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, type LucideIcon } from 'lucide-react';
import type { RecordStats } from './types';

interface StatCardProps {
  label: string;
  description: string;
  icon: LucideIcon;
  stats: RecordStats;
  accent: string;
  active: boolean;
  onSelect: () => void;
  index: number;
}

function useCountUp(target: number, duration = 900) {
  const reduce = useReducedMotion();
  const currentRef = useRef(0);
  const [value, setValue] = useState(reduce ? target : 0);

  useEffect(() => {
    if (reduce) {
      currentRef.current = target;
      setValue(target);
      return;
    }
    const from = currentRef.current;
    if (from === target) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      const next = Math.round(from + (target - from) * eased);
      currentRef.current = next;
      setValue(next);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration, reduce]);

  return value;
}

export default function StatCard({
  label,
  description,
  icon: Icon,
  stats,
  accent,
  active,
  onSelect,
  index,
}: StatCardProps) {
  const count = useCountUp(stats.total);
  const viewedPct = stats.total > 0 ? Math.round((stats.viewed / stats.total) * 100) : 0;
  const unreadPct = stats.total > 0 ? Math.round((stats.unread / stats.total) * 100) : 0;
  const viewedWidth = stats.total > 0 ? (stats.viewed / stats.total) * 100 : 0;
  const unreadWidth = stats.total > 0 ? (stats.unread / stats.total) * 100 : 0;

  return (
    <motion.button
      type="button"
      onClick={onSelect}
      aria-pressed={active}
      initial={{ opacity: 0, y: 26 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.05 + index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      whileTap={{ scale: 0.985 }}
      className={`group relative h-full w-full overflow-hidden rounded-[26px] border p-5 text-left transition-colors duration-300 ${
        active
          ? 'border-citrus/50 bg-[#0d271f] shadow-[0_26px_60px_-30px_rgba(223,160,69,0.55)]'
          : 'border-white/[0.07] bg-[#0a1f18]/80 hover:border-white/20'
      }`}
    >
      {/* Accent glow that swells on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-25 blur-3xl transition-all duration-700 group-hover:scale-125 group-hover:opacity-50"
        style={{ background: accent }}
      />
      {active && (
        <motion.span
          layoutId="admin-stat-active"
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-6 top-0 h-[2px] rounded-full bg-gradient-to-r from-transparent via-citrus to-transparent"
          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
        />
      )}

      <div className="relative z-10">
        <div className="mb-5 flex items-start justify-between">
          <span
            className="flex h-11 w-11 items-center justify-center rounded-2xl ring-1 ring-inset ring-white/10"
            style={{ background: `${accent}1f`, color: accent }}
          >
            <Icon className="h-5 w-5" />
          </span>
          {stats.unread > 0 ? (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-citrus px-2.5 py-1 text-[11px] font-bold text-[#06140f] shadow-[0_8px_24px_-10px_rgba(223,160,69,0.9)]">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#06140f]/60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#06140f]" />
              </span>
              {stats.unread} new
            </span>
          ) : (
            <span className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] font-semibold text-sage/70">
              All caught up
            </span>
          )}
        </div>

        <div className="flex items-end justify-between gap-3">
          <div>
            <div className="font-display text-[44px] leading-none tracking-tight text-[#F5EFE2]">
              {count.toLocaleString()}
            </div>
            <div className="mt-2 text-sm font-semibold text-[#F2EDDF]">{label}</div>
          </div>
          <ArrowUpRight className="mb-1 h-5 w-5 -translate-x-1 translate-y-1 text-sage/50 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:text-citrus group-hover:opacity-100" />
        </div>

        <p className="mt-1.5 text-xs leading-relaxed text-sage/70">{description}</p>

        <div className="mt-5">
          <div className="flex items-center justify-between text-[11px] text-sage/70">
            <span>
              Viewed <span className="font-semibold text-[#F2EDDF]">{stats.viewed}</span>
            </span>
            <span>
              Unread <span className="font-semibold text-[#F2EDDF]">{stats.unread}</span>
            </span>
          </div>
          <div className="mt-2 flex h-1.5 w-full overflow-hidden rounded-full bg-white/[0.07]">
            <motion.span
              className="h-full rounded-full"
              style={{ background: accent }}
              initial={{ width: 0 }}
              animate={{ width: `${viewedWidth}%` }}
              transition={{ duration: 0.8, delay: 0.3 + index * 0.07, ease: [0.22, 1, 0.36, 1] }}
            />
            <motion.span
              className="h-full rounded-full bg-[#F5EFE2]/80"
              initial={{ width: 0 }}
              animate={{ width: `${unreadWidth}%` }}
              transition={{ duration: 0.8, delay: 0.4 + index * 0.07, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-sage/60">
            <span>{viewedPct}% viewed</span>
            <span className="text-sage/30">·</span>
            <span>{unreadPct}% unread</span>
            {stats.archived > 0 && (
              <>
                <span className="text-sage/30">·</span>
                <span>{stats.archived} archived</span>
              </>
            )}
            {stats.completed > 0 && (
              <>
                <span className="text-sage/30">·</span>
                <span className="text-emerald-300/80">{stats.completed} completed</span>
              </>
            )}
            {stats.cancelled > 0 && (
              <>
                <span className="text-sage/30">·</span>
                <span className="text-rose-300/80">{stats.cancelled} cancelled</span>
              </>
            )}
          </div>
        </div>
      </div>
    </motion.button>
  );
}
