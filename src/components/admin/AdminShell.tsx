import { useState, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { LogOut, Mail, RefreshCw, type LucideIcon } from 'lucide-react';

export interface AdminNavItem {
  id: string;
  label: string;
  icon: LucideIcon;
  count: number;
  unread: number;
}

export interface AdminOperation {
  label: string;
  icon: LucideIcon;
  onClick: () => void;
}

interface AdminShellProps {
  navItems: AdminNavItem[];
  operations: AdminOperation[];
  activeTab: string;
  onSelectTab: (id: string) => void;
  userEmail?: string;
  roleLabel: string;
  emailHref: string;
  onRefresh: () => void;
  onLogout: () => void;
  children: ReactNode;
}

const EASE = [0.22, 1, 0.36, 1] as const;

function Brand() {
  return (
    <div className="flex items-center gap-3">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-cream ring-1 ring-white/10">
        <img src="/image.png" alt="" className="h-9 w-9 object-contain" />
      </span>
      <div>
        <p className="font-display text-lg leading-none text-[#F5EFE2]">
          Benbol <span className="text-citrus">Pharmacy</span>
        </p>
        <p className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.24em] text-sage/60">
          Admin console
        </p>
      </div>
    </div>
  );
}

export default function AdminShell({
  navItems,
  operations,
  activeTab,
  onSelectTab,
  userEmail,
  roleLabel,
  emailHref,
  onRefresh,
  onLogout,
  children,
}: AdminShellProps) {
  const [spinning, setSpinning] = useState(false);

  const handleRefresh = () => {
    if (spinning) return;
    setSpinning(true);
    onRefresh();
    window.setTimeout(() => setSpinning(false), 800);
  };

  const today = new Date().toLocaleDateString(undefined, {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });

  const monogram = (userEmail || 'A').charAt(0).toUpperCase();

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#05130e] font-sans text-[#F2EDDF] antialiased">
      {/* Ambient backdrop */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0">
        <div className="absolute -left-48 -top-48 h-[540px] w-[540px] rounded-full bg-[#17493A]/55 blur-[120px]" />
        <div className="absolute right-[-180px] top-1/4 h-[480px] w-[480px] rounded-full bg-[#DFA045]/10 blur-[130px]" />
        <div className="absolute bottom-[-200px] left-1/3 h-[420px] w-[420px] rounded-full bg-[#2E6B56]/30 blur-[130px]" />
        <div className="dotgrid absolute inset-0 opacity-30" />
      </div>

      {/* Desktop sidebar */}
      <motion.aside
        initial={{ opacity: 0, x: -28 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.55, ease: EASE }}
        className="fixed inset-y-0 left-0 z-40 hidden w-[270px] flex-col border-r border-white/[0.06] bg-[#071810]/90 backdrop-blur-2xl lg:flex"
      >
        <div className="px-6 pb-6 pt-7">
          <Brand />
        </div>

        <nav className="flex-1 space-y-6 overflow-y-auto px-4 pb-4">
          <div>
            <p className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-sage/50">
              Inbox
            </p>
            <div className="space-y-1">
              {navItems.map((item) => {
                const active = activeTab === item.id;
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectTab(item.id)}
                    className={`group relative flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left transition-colors ${
                      active ? 'text-[#06140f]' : 'text-[#E9E2D0]/70 hover:bg-white/[0.05] hover:text-[#F5EFE2]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="admin-nav-active"
                        className="absolute inset-0 rounded-2xl bg-citrus shadow-[0_14px_34px_-14px_rgba(223,160,69,0.9)]"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      />
                    )}
                    <span
                      className={`relative z-10 flex h-9 w-9 items-center justify-center rounded-xl transition-colors ${
                        active
                          ? 'bg-[#06140f]/10 text-[#06140f]'
                          : 'bg-white/[0.05] text-sage group-hover:text-citrus'
                      }`}
                    >
                      <Icon className="h-[18px] w-[18px]" />
                    </span>
                    <span className="relative z-10 flex-1 truncate text-sm font-semibold">
                      {item.label}
                    </span>
                    {item.unread > 0 && (
                      <span
                        className={`relative z-10 rounded-full px-2 py-0.5 text-[11px] font-bold tabular-nums ${
                          active ? 'bg-[#06140f] text-citrus' : 'bg-citrus text-[#06140f]'
                        }`}
                      >
                        {item.unread}
                      </span>
                    )}
                    <span
                      className={`relative z-10 text-xs tabular-nums ${
                        active ? 'text-[#06140f]/60' : 'text-sage/50'
                      }`}
                    >
                      {item.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {operations.length > 0 && (
            <div>
              <p className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-sage/50">
                Operations
              </p>
              <div className="space-y-1">
                {operations.map((op) => {
                  const Icon = op.icon;
                  return (
                    <button
                      key={op.label}
                      type="button"
                      onClick={op.onClick}
                      className="group flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left text-[#E9E2D0]/70 transition-colors hover:bg-white/[0.05] hover:text-[#F5EFE2]"
                    >
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/[0.05] text-sage transition-colors group-hover:text-citrus">
                        <Icon className="h-[18px] w-[18px]" />
                      </span>
                      <span className="flex-1 truncate text-sm font-semibold">{op.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </nav>

        <div className="border-t border-white/[0.06] p-4">
          <div className="flex items-center gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.03] p-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-citrus/15 font-display text-sm text-citrus">
              {monogram}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold text-[#F2EDDF]">{userEmail || '—'}</p>
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-sage/60">
                {roleLabel}
              </p>
            </div>
            <button
              type="button"
              onClick={onLogout}
              title="Log out"
              aria-label="Log out"
              className="flex h-8 w-8 items-center justify-center rounded-xl text-sage transition-colors hover:bg-rose-500/15 hover:text-rose-300"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </motion.aside>

      {/* Mobile top bar */}
      <div className="sticky top-0 z-40 border-b border-white/[0.06] bg-[#05130e]/90 backdrop-blur-2xl lg:hidden">
        <div className="flex items-center justify-between gap-3 px-4 py-3">
          <Brand />
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleRefresh}
              aria-label="Refresh data"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#E9E2D0]"
            >
              <RefreshCw className={`h-4 w-4 ${spinning ? 'animate-spin' : ''}`} />
            </button>
            <button
              type="button"
              onClick={onLogout}
              aria-label="Log out"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-rose-300"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
        <div
          className="flex gap-2 overflow-x-auto px-4 pb-3"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {navItems.map((item) => {
            const active = activeTab === item.id;
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`flex shrink-0 items-center gap-2 rounded-full px-3.5 py-2 text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-citrus text-[#06140f]'
                    : 'border border-white/10 bg-white/[0.04] text-[#E9E2D0]/80'
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.label}
                {item.unread > 0 && (
                  <span
                    className={`rounded-full px-1.5 text-[10px] font-bold ${
                      active ? 'bg-[#06140f] text-citrus' : 'bg-citrus text-[#06140f]'
                    }`}
                  >
                    {item.unread}
                  </span>
                )}
              </button>
            );
          })}
          {operations.map((op) => {
            const Icon = op.icon;
            return (
              <button
                key={op.label}
                type="button"
                onClick={op.onClick}
                className="flex shrink-0 items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs font-semibold text-[#E9E2D0]/80"
              >
                <Icon className="h-4 w-4" />
                {op.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main column */}
      <div className="relative lg:pl-[270px]">
        <main className="mx-auto w-full max-w-[1400px] px-4 pb-16 sm:px-6 lg:px-10">
          <header className="sticky top-0 z-30 -mx-4 mb-7 border-b border-white/[0.06] bg-[#05130e]/80 px-4 py-4 backdrop-blur-2xl sm:-mx-6 sm:px-6 lg:-mx-10 lg:px-10">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-citrus/80">
                  Admin console
                </p>
                <h1 className="mt-0.5 font-display text-2xl font-medium leading-tight text-[#F5EFE2] sm:text-[28px]">
                  Command centre
                </h1>
                <p className="mt-1 truncate text-xs text-sage/70">
                  {today} · {roleLabel}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleRefresh}
                  title="Refresh all data"
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs font-semibold text-[#E9E2D0] transition-colors hover:border-citrus/50 hover:text-citrus"
                >
                  <motion.span
                    animate={spinning ? { rotate: 360 } : { rotate: 0 }}
                    transition={
                      spinning
                        ? { repeat: Infinity, duration: 0.8, ease: 'linear' }
                        : { duration: 0.2 }
                    }
                    className="flex"
                  >
                    <RefreshCw className="h-4 w-4" />
                  </motion.span>
                  <span className="hidden sm:inline">Refresh</span>
                </button>
                <a
                  href={emailHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Open Benbol Pharmacy Email"
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs font-semibold text-[#E9E2D0] transition-colors hover:border-citrus/50 hover:text-citrus"
                >
                  <Mail className="h-4 w-4" />
                  <span className="hidden sm:inline">Email</span>
                </a>
                <button
                  type="button"
                  onClick={onLogout}
                  className="hidden items-center gap-2 rounded-full border border-rose-400/20 bg-rose-500/10 px-3.5 py-2 text-xs font-semibold text-rose-200 transition-colors hover:border-rose-400/50 hover:bg-rose-500/20 lg:inline-flex"
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </button>
              </div>
            </div>
          </header>
          {children}
        </main>
      </div>
    </div>
  );
}
