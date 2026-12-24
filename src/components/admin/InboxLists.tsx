import type { ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronRight,
  Inbox,
  type LucideIcon,
} from 'lucide-react';
import { formatDay, initials } from './format';
import type {
  Appointment,
  ChatSession,
  ContactSubmission,
  NewsletterSubscriber,
  PrescriptionRefill,
} from './types';

const EASE = [0.22, 1, 0.36, 1] as const;

const STATUS_STYLES: Record<string, string> = {
  new: 'border-citrus/30 bg-citrus/15 text-citrus',
  pending: 'border-sky-400/25 bg-sky-400/10 text-sky-300',
  'in-progress': 'border-violet-400/25 bg-violet-400/10 text-violet-300',
  completed: 'border-emerald-400/25 bg-emerald-400/10 text-emerald-300',
  cancelled: 'border-rose-400/25 bg-rose-400/10 text-rose-300',
};

export function StatusPill({ status }: { status?: string }) {
  const key = (status || 'new').toLowerCase();
  const label = key
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
  return (
    <span
      className={`inline-flex items-center whitespace-nowrap rounded-full border px-2.5 py-1 text-[11px] font-semibold ${
        STATUS_STYLES[key] || 'border-white/10 bg-white/[0.04] text-sage'
      }`}
    >
      {label}
    </span>
  );
}

function ArchivedPill() {
  return (
    <span className="inline-flex items-center whitespace-nowrap rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-semibold text-sage">
      Archived
    </span>
  );
}

interface ListRowProps {
  index: number;
  unread?: boolean;
  archived?: boolean;
  accent: string;
  avatar: ReactNode;
  title: string;
  subtitle?: string;
  meta?: ReactNode;
  trailing?: ReactNode;
  onSelect: () => void;
}

function ListRow({
  index,
  unread,
  archived,
  accent,
  avatar,
  title,
  subtitle,
  meta,
  trailing,
  onSelect,
}: ListRowProps) {
  return (
    <motion.li
      layout="position"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -28 }}
      transition={{ duration: 0.32, delay: Math.min(index * 0.035, 0.35), ease: EASE }}
    >
      <button
        type="button"
        onClick={onSelect}
        className="group relative flex w-full items-center gap-3 rounded-2xl border border-transparent px-3 py-3.5 text-left transition-all duration-200 hover:border-white/10 hover:bg-white/[0.045] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-citrus/60 sm:gap-4 sm:px-4"
      >
        {unread && (
          <span
            aria-hidden="true"
            className="absolute left-0 top-1/2 h-9 w-[3px] -translate-y-1/2 rounded-full bg-citrus shadow-[0_0_16px_rgba(223,160,69,0.8)]"
          />
        )}
        <span
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl font-display text-base ring-1 ring-inset ring-white/10"
          style={{ background: `${accent}1c`, color: accent }}
        >
          {avatar}
        </span>

        <span className="min-w-0 flex-1">
          <span className="flex items-center gap-2">
            <span
              className={`truncate text-sm text-[#F5EFE2] ${
                unread ? 'font-bold' : 'font-semibold'
              }`}
            >
              {title}
            </span>
            {archived && <ArchivedPill />}
          </span>
          {subtitle && (
            <span className="mt-0.5 block truncate text-xs text-sage/70">{subtitle}</span>
          )}
          {meta && (
            <span className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-sage/50 sm:hidden">
              {meta}
            </span>
          )}
        </span>

        {meta && (
          <span className="hidden shrink-0 text-right text-[11px] leading-relaxed text-sage/60 sm:block">
            {meta}
          </span>
        )}

        {trailing && <span className="flex shrink-0 items-center gap-2">{trailing}</span>}

        <ChevronRight className="h-4 w-4 shrink-0 text-sage/40 transition-all duration-300 group-hover:translate-x-1.5 group-hover:text-citrus" />
      </button>
    </motion.li>
  );
}

const listClass = 'space-y-1.5';

interface ListProps<T> {
  items: T[];
  onSelect: (item: T) => void;
}

export function ContactsList({ items, onSelect }: ListProps<ContactSubmission>) {
  return (
    <ul className={listClass}>
      <AnimatePresence initial={false}>
        {items.map((item, index) => (
          <ListRow
            key={item.id}
            index={index}
            unread={!item.is_read}
            archived={item.is_archived}
            accent="#DFA045"
            avatar={initials(item.full_name)}
            title={item.full_name}
            subtitle={item.subject || item.message}
            meta={
              <>
                <span className="block max-w-[200px] truncate">{item.email}</span>
                <span className="block">{formatDay(item.created_at)}</span>
              </>
            }
            trailing={<StatusPill status={item.status || 'new'} />}
            onSelect={() => onSelect(item)}
          />
        ))}
      </AnimatePresence>
    </ul>
  );
}

export function SubscribersList({ items, onSelect }: ListProps<NewsletterSubscriber>) {
  return (
    <ul className={listClass}>
      <AnimatePresence initial={false}>
        {items.map((item, index) => (
          <ListRow
            key={item.id}
            index={index}
            unread={!item.is_read}
            archived={item.is_archived}
            accent="#F0A58B"
            avatar={initials(item.full_name || item.email, '@')}
            title={item.email}
            subtitle={item.full_name || 'Newsletter subscriber'}
            meta={<span className="block">{formatDay(item.created_at)}</span>}
            trailing={
              !item.is_read && !item.is_archived ? (
                <span className="rounded-full bg-citrus px-2.5 py-1 text-[11px] font-bold text-[#06140f]">
                  New
                </span>
              ) : null
            }
            onSelect={() => onSelect(item)}
          />
        ))}
      </AnimatePresence>
    </ul>
  );
}

export function MessagesList({ items, onSelect }: ListProps<ChatSession>) {
  return (
    <ul className={listClass}>
      <AnimatePresence initial={false}>
        {items.map((session, index) => (
          <ListRow
            key={session.sessionId}
            index={index}
            unread={session.hasUnread}
            archived={session.isArchived}
            accent="#7DD3FC"
            avatar={initials(session.userName)}
            title={session.userName}
            subtitle={session.lastMessage}
            meta={
              <>
                <span className="block">
                  {session.messageCount} {session.messageCount === 1 ? 'message' : 'messages'}
                </span>
                <span className="block">{formatDay(session.lastMessageTime)}</span>
              </>
            }
            trailing={
              session.hasUnread && !session.isArchived ? (
                <span className="rounded-full bg-citrus px-2.5 py-1 text-[11px] font-bold text-[#06140f]">
                  New
                </span>
              ) : null
            }
            onSelect={() => onSelect(session)}
          />
        ))}
      </AnimatePresence>
    </ul>
  );
}

export function AppointmentsList({ items, onSelect }: ListProps<Appointment>) {
  return (
    <ul className={listClass}>
      <AnimatePresence initial={false}>
        {items.map((item, index) => (
          <ListRow
            key={item.id}
            index={index}
            unread={!item.is_read}
            archived={item.is_archived}
            accent="#8FD3B6"
            avatar={initials(item.full_name)}
            title={item.full_name}
            subtitle={[item.service_type, item.preferred_date, item.preferred_time]
              .filter(Boolean)
              .join(' · ')}
            meta={
              <>
                <span className="block max-w-[200px] truncate">{item.email}</span>
                <span className="block">{formatDay(item.created_at)}</span>
              </>
            }
            trailing={<StatusPill status={item.status || 'pending'} />}
            onSelect={() => onSelect(item)}
          />
        ))}
      </AnimatePresence>
    </ul>
  );
}

export function RefillsList({ items, onSelect }: ListProps<PrescriptionRefill>) {
  return (
    <ul className={listClass}>
      <AnimatePresence initial={false}>
        {items.map((item, index) => (
          <ListRow
            key={item.id}
            index={index}
            unread={!item.is_read}
            archived={item.is_archived}
            accent="#A5B4FC"
            avatar={initials(item.full_name)}
            title={item.full_name}
            subtitle={[
              item.medication_name || 'Medication refill',
              item.prescription_number ? `Rx ${item.prescription_number}` : '',
            ]
              .filter(Boolean)
              .join(' · ')}
            meta={
              <>
                <span className="block max-w-[200px] truncate">{item.email}</span>
                <span className="block">{formatDay(item.created_at)}</span>
              </>
            }
            trailing={<StatusPill status={item.status || 'pending'} />}
            onSelect={() => onSelect(item)}
          />
        ))}
      </AnimatePresence>
    </ul>
  );
}

export function ListEmpty({
  icon: Icon = Inbox,
  title,
  hint,
}: {
  icon?: LucideIcon;
  title: string;
  hint: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, ease: EASE }}
      className="flex flex-col items-center justify-center px-6 py-16 text-center"
    >
      <span className="relative flex h-16 w-16 items-center justify-center rounded-3xl border border-white/10 bg-white/[0.03] text-sage/70">
        <span className="absolute inset-0 rounded-3xl bg-citrus/10 blur-xl" />
        <Icon className="relative h-7 w-7" />
      </span>
      <p className="mt-4 font-display text-lg text-[#F5EFE2]">{title}</p>
      <p className="mt-1 max-w-xs text-xs leading-relaxed text-sage/60">{hint}</p>
    </motion.div>
  );
}
