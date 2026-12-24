import { useEffect, type ComponentType, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Archive,
  ArchiveRestore,
  ChevronDown,
  Mail,
  MailOpen,
  Trash2,
  X,
} from 'lucide-react';

interface RecordDrawerProps {
  open: boolean;
  onClose: () => void;
  eyebrow: string;
  title: string;
  subtitle?: string;
  initials?: string;
  accent?: string;
  children: ReactNode;
  footer?: ReactNode;
}

export default function RecordDrawer({
  open,
  onClose,
  eyebrow,
  title,
  subtitle,
  initials,
  accent = '#DFA045',
  children,
  footer,
}: RecordDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = previous;
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[70] flex justify-end">
          <motion.div
            key="backdrop"
            className="absolute inset-0 bg-[#03100b]/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.aside
            key="panel"
            role="dialog"
            aria-modal="true"
            aria-label={title}
            className="relative flex h-full w-full max-w-[540px] flex-col border-l border-white/10 bg-[#081c15] shadow-[-30px_0_90px_-20px_rgba(0,0,0,0.75)]"
            initial={{ x: '104%' }}
            animate={{ x: 0 }}
            exit={{ x: '104%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 32, mass: 0.9 }}
          >
            <div className="h-[3px] w-full shrink-0 bg-gradient-to-r from-citrus via-citrus/50 to-transparent" />

            <div className="flex shrink-0 items-start gap-4 border-b border-white/[0.07] px-6 py-5 sm:px-7">
              <span
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl font-display text-lg ring-1 ring-inset ring-white/10"
                style={{ background: `${accent}1f`, color: accent }}
              >
                {initials || '—'}
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-citrus/80">
                  {eyebrow}
                </p>
                <h2 className="mt-1 truncate font-display text-xl leading-tight text-[#F5EFE2]">
                  {title}
                </h2>
                {subtitle && <p className="mt-1 truncate text-xs text-sage/70">{subtitle}</p>}
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close panel"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-sage transition-all duration-300 hover:rotate-90 hover:border-citrus/50 hover:text-citrus"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6 sm:px-7">{children}</div>

            {footer && (
              <div className="shrink-0 border-t border-white/[0.07] bg-[#06150f]/80 px-6 py-5 sm:px-7">
                {footer}
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}

export function DrawerField({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <dt className="text-[10px] font-semibold uppercase tracking-[0.2em] text-sage/60">{label}</dt>
      <dd className="mt-1 break-words text-[15px] leading-relaxed text-[#F2EDDF]">
        {children || <span className="text-sage/40">—</span>}
      </dd>
    </div>
  );
}

export function DrawerSection({
  title,
  icon: Icon,
  children,
}: {
  title: string;
  icon?: ComponentType<{ className?: string }>;
  children: ReactNode;
}) {
  return (
    <section>
      <h3 className="mb-3 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-sage/70">
        {Icon && <Icon className="h-3.5 w-3.5 text-citrus" />}
        {title}
      </h3>
      {children}
    </section>
  );
}

export function DrawerMessage({ text }: { text?: string }) {
  if (!text) {
    return <p className="text-sm italic text-sage/50">No message provided.</p>;
  }
  return (
    <blockquote className="rounded-2xl border border-white/[0.07] bg-white/[0.03] p-4 text-[15px] leading-relaxed text-[#F2EDDF]">
      {text}
    </blockquote>
  );
}

export interface RecordActionBarProps {
  canMarkAsRead: boolean;
  canArchive: boolean;
  canUpdateStatus: boolean;
  canDelete: boolean;
  isRead: boolean;
  isArchived: boolean;
  status?: string;
  statusOptions?: { value: string; label: string }[];
  onToggleRead: () => void;
  onToggleArchive: () => void;
  onUpdateStatus?: (status: string) => void;
  onDelete: () => void;
}

const pillBase =
  'inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50';

export function RecordActionBar({
  canMarkAsRead,
  canArchive,
  canUpdateStatus,
  canDelete,
  isRead,
  isArchived,
  status,
  statusOptions,
  onToggleRead,
  onToggleArchive,
  onUpdateStatus,
  onDelete,
}: RecordActionBarProps) {
  const showStatus = canUpdateStatus && !!statusOptions?.length && !!onUpdateStatus;
  const hasAny = canMarkAsRead || canArchive || showStatus || canDelete;

  if (!hasAny) {
    return (
      <p className="text-xs text-sage/60">
        View-only access — ask an administrator for changes.
      </p>
    );
  }

  return (
    <div className="space-y-4">
      {showStatus && (
        <label className="block">
          <span className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.2em] text-sage/60">
            Status
          </span>
          <span className="relative block">
            <select
              value={status || statusOptions![0].value}
              onChange={(e) => onUpdateStatus!(e.target.value)}
              className="w-full appearance-none rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 pr-10 text-sm font-semibold text-[#F2EDDF] outline-none transition-colors focus:border-citrus/60 focus:ring-2 focus:ring-citrus/20"
            >
              {statusOptions!.map((opt) => (
                <option key={opt.value} value={opt.value} className="bg-[#081c15] text-[#F2EDDF]">
                  {opt.label}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-sage/70" />
          </span>
        </label>
      )}

      <div className="flex flex-wrap items-center gap-2">
        {canMarkAsRead && (
          <button
            type="button"
            onClick={onToggleRead}
            className={`${pillBase} border border-white/10 bg-white/[0.05] text-[#F2EDDF] hover:border-citrus/50 hover:text-citrus`}
          >
            {isRead ? <Mail className="h-4 w-4" /> : <MailOpen className="h-4 w-4" />}
            {isRead ? 'Mark as unread' : 'Mark as read'}
          </button>
        )}
        {canArchive && (
          <button
            type="button"
            onClick={onToggleArchive}
            className={`${pillBase} border border-white/10 bg-white/[0.05] text-[#F2EDDF] hover:border-citrus/50 hover:text-citrus`}
          >
            {isArchived ? (
              <ArchiveRestore className="h-4 w-4" />
            ) : (
              <Archive className="h-4 w-4" />
            )}
            {isArchived ? 'Unarchive' : 'Archive'}
          </button>
        )}
        {canDelete && (
          <button
            type="button"
            onClick={onDelete}
            className={`${pillBase} ml-auto border border-rose-400/20 bg-rose-500/10 text-rose-200 hover:border-rose-400/50 hover:bg-rose-500/20`}
          >
            <Trash2 className="h-4 w-4" />
            Delete
          </button>
        )}
      </div>
    </div>
  );
}
