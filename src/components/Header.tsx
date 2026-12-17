import { Menu, X, Phone, Moon, Sun, Clock, MapPin, ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext';

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

const navItems = [
  { name: 'Home', id: 'home' },
  { name: 'About Us', id: 'about' },
  { name: 'Services', id: 'services' },
  { name: 'Health Resources', id: 'blog' },
  { name: 'FAQ', id: 'faq' },
  { name: 'Contact', id: 'contact' },
];

export default function Header({ currentPage, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const handleNavigate = (page: string) => {
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  return (
    <motion.header
      className="sticky top-0 z-50"
      initial={{ y: -32, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Top strip: hours + phone */}
      <div className="bg-pine-deep text-cream/70">
        <div className="wrap flex h-9 items-center justify-between gap-4 text-[11px] font-medium uppercase tracking-[0.16em]">
          <p className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 text-citrus" aria-hidden="true" />
            <span>Sangotedo, Lagos</span>
            <span className="mx-1 hidden text-cream/25 sm:inline">/</span>
            <Clock className="hidden h-3.5 w-3.5 text-citrus sm:block" aria-hidden="true" />
            <span className="hidden sm:inline">Mon–Sat, 8am–8pm</span>
          </p>
          <a href="tel:09167858034" className="flex items-center gap-2 transition-colors hover:text-citrus">
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="tracking-[0.12em]">09167858034</span>
          </a>
        </div>
      </div>

      {/* Main bar */}
      <div className="border-b border-line bg-paper/90 backdrop-blur-md">
        <div className="wrap flex h-[72px] items-center justify-between gap-6">
          {/* Logo */}
          <button
            onClick={() => handleNavigate('home')}
            className="group flex items-center gap-3 text-left"
            aria-label="Benbol Pharmacy — home"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-black shadow-seal ring-1 ring-cream/15">
              <img
                src="/image.png"
                alt="Benbol Global Services Ltd"
                className="h-10 w-auto transition-transform duration-300 group-hover:scale-105"
              />
            </span>
            <span className="leading-none">
              <span className="block font-display text-[22px] font-medium tracking-[-0.01em] text-ink">
                Benbol <em className="italic text-citrus">Pharmacy</em>
              </span>
              <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.24em] text-ink-soft">
                Sangotedo · Lagos
              </span>
            </span>
          </button>

          {/* Desktop navigation */}
          <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Main navigation">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavigate(item.id)}
                aria-current={currentPage === item.id ? 'page' : undefined}
                className={`relative rounded-full px-4 py-2 text-[13px] font-medium transition-colors ${
                  currentPage === item.id ? 'bg-paper-2 text-ink' : 'text-ink-soft hover:text-ink'
                }`}
              >
                {item.name}
                {currentPage === item.id && (
                  <span className="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-citrus" />
                )}
              </button>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={toggleTheme}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink-soft transition-colors hover:border-ink hover:text-ink"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? <Moon className="h-[18px] w-[18px]" /> : <Sun className="h-[18px] w-[18px]" />}
            </button>
            <button
              onClick={() => handleNavigate('appointment')}
              className="btn-primary hidden !px-5 !py-2.5 lg:inline-flex"
            >
              Book a consultation
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              onClick={() => setMobileMenuOpen((open) => !open)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink transition-colors hover:border-ink lg:hidden"
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <nav
            className="max-h-[calc(100dvh-116px)] overflow-y-auto border-t border-line bg-paper lg:hidden"
            aria-label="Mobile navigation"
          >
            <div className="wrap flex flex-col py-4">
              {navItems.map((item, index) => (
                <button
                  key={item.id}
                  onClick={() => handleNavigate(item.id)}
                  className={`flex items-center justify-between border-b border-line py-4 text-left font-display text-2xl transition-colors ${
                    currentPage === item.id ? 'text-citrus' : 'text-ink hover:text-pine'
                  }`}
                >
                  {item.name}
                  <span className="text-[11px] font-sans font-semibold tracking-[0.2em] text-ink-soft">
                    0{index + 1}
                  </span>
                </button>
              ))}
              <div className="mt-6 flex flex-col gap-3">
                <button onClick={() => handleNavigate('appointment')} className="btn-primary w-full">
                  Book a consultation
                </button>
                <a href="tel:09167858034" className="btn-ghost w-full">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call 09167858034
                </a>
              </div>
            </div>
          </nav>
        )}
      </div>
    </motion.header>
  );
}
