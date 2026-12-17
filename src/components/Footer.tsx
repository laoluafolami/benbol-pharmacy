import { Phone, Mail, MapPin, Clock, Facebook, Instagram, Twitter, Linkedin, MessageCircle, ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { supabase } from '../lib/supabase';

interface FooterProps {
  onNavigate: (page: string) => void;
}

const socials = [
  { href: 'https://facebook.com/benbolpharmacy', label: 'Facebook', Icon: Facebook },
  { href: 'https://instagram.com/benbolpharmacy', label: 'Instagram', Icon: Instagram },
  { href: 'https://twitter.com/benbolpharmacy', label: 'Twitter', Icon: Twitter },
  { href: 'https://linkedin.com/company/benbolpharmacy', label: 'LinkedIn', Icon: Linkedin },
  { href: 'https://wa.me/2349167858304', label: 'WhatsApp', Icon: MessageCircle },
];

const quickLinks = [
  { label: 'About Us', page: 'about' },
  { label: 'Our Services', page: 'services' },
  { label: 'Health Resources', page: 'blog' },
  { label: 'FAQ', page: 'faq' },
  { label: 'Contact Us', page: 'contact' },
];

export default function Footer({ onNavigate }: FooterProps) {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      if (!email.trim()) {
        setMessage('Please enter a valid email address.');
        setLoading(false);
        return;
      }

      const { error } = await supabase
        .from('newsletter_subscribers')
        .insert([{ email, full_name: '' }]);

      if (error) {
        if (error.code === '23505') {
          setMessage('You are already subscribed!');
        } else {
          console.error('Supabase error:', error);
          setMessage('Failed to subscribe. Please try again later.');
        }
      } else {
        setMessage('Successfully subscribed to our newsletter!');
        setEmail('');
        // Clear success message after 5 seconds
        setTimeout(() => {
          setMessage('');
        }, 5000);
      }
    } catch (error) {
      console.error('Newsletter error:', error);
      setMessage('Failed to subscribe. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer className="relative overflow-hidden bg-pine-deep text-cream/70">
      <div className="dotgrid pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />

      <div className="wrap relative">
        {/* Closing call to action */}
        <div className="grid gap-8 border-b border-cream/10 py-14 md:grid-cols-[1.4fr_1fr] md:items-end">
          <div>
            <p className="eyebrow text-cream/50">Visit the counter</p>
            <h2 className="mt-4 max-w-xl font-display text-3xl font-medium leading-[1.05] tracking-[-0.02em] text-cream sm:text-5xl">
              Your neighbourhood pharmacy, <em className="italic text-citrus">run on care.</em>
            </h2>
          </div>
          <div className="flex flex-wrap gap-3 md:justify-end">
            <button onClick={() => onNavigate('appointment')} className="btn-light">
              Book a consultation
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button onClick={() => onNavigate('refill')} className="btn-outline-light">
              Refill a prescription
            </button>
          </div>
        </div>

        {/* Main grid */}
        <div className="grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.3fr_1.2fr]">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-black ring-1 ring-cream/15">
                <img src="/image.png" alt="Benbol Global Services Ltd" className="h-11 w-auto" />
              </span>
              <span className="leading-none">
                <span className="block font-display text-[22px] font-medium text-cream">
                  Benbol <em className="italic text-citrus">Pharmacy</em>
                </span>
                <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.24em] text-cream/50">
                  Benbol Global Services Ltd
                </span>
              </span>
            </div>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream/60">
              Your trusted community pharmacy committed to providing quality healthcare products and professional
              pharmaceutical services.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {socials.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-cream/15 text-cream/70 transition-colors hover:border-citrus hover:text-citrus"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-cream/45">Explore</h3>
            <ul className="mt-5 space-y-3 text-[15px]">
              {quickLinks.map((link) => (
                <li key={link.page}>
                  <button
                    onClick={() => onNavigate(link.page)}
                    className="transition-colors hover:text-citrus"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-cream/45">Contact</h3>
            <ul className="mt-5 space-y-4 text-sm leading-relaxed">
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-citrus" aria-hidden="true" />
                <a href="tel:09167858034" className="transition-colors hover:text-citrus">
                  09167858034
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-citrus" aria-hidden="true" />
                <a href="mailto:benbolglobal@gmail.com" className="break-all transition-colors hover:text-citrus">
                  benbolglobal@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-citrus" aria-hidden="true" />
                <span>
                  Benbol Pharmacy, Vickie's Plaza, Lekki-Epe Expressway, Sun View 2nd gate Bus stop, Opposite Peace
                  Garden &amp; Crown Estates, Sangotedo, Lagos
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-citrus" aria-hidden="true" />
                <span>Mon–Sat: 8:00 AM – 8:00 PM</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-cream/45">Newsletter</h3>
            <p className="mt-5 text-sm leading-relaxed text-cream/60">
              Subscribe to receive health tips and pharmacy updates.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="mt-4 space-y-2">
              <label htmlFor="footer-newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="footer-newsletter-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                required
                className="w-full rounded-full border border-cream/20 bg-cream/5 px-5 py-3 text-sm text-cream placeholder:text-cream/40 focus:border-citrus focus:outline-none focus:ring-2 focus:ring-citrus/30"
              />
              <button type="submit" disabled={loading} className="btn-citrus w-full">
                {loading ? 'Subscribing...' : 'Subscribe'}
              </button>
              {message && (
                <div
                  className={`mt-2 text-sm ${message.includes('Success') ? 'text-emerald-300' : 'text-amber-300'}`}
                  role="status"
                >
                  {message}
                </div>
              )}
            </form>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-cream/10 py-6 text-[13px] text-cream/50 md:flex-row">
          <p>&copy; {new Date().getFullYear()} Benbol Pharmacy. All rights reserved.</p>
          <div className="flex flex-wrap justify-center gap-5">
            <button onClick={() => onNavigate('privacy')} className="transition-colors hover:text-citrus">
              Privacy Policy
            </button>
            <button onClick={() => onNavigate('cookies')} className="transition-colors hover:text-citrus">
              Cookie Policy
            </button>
            <button onClick={() => onNavigate('terms')} className="transition-colors hover:text-citrus">
              Terms of Use
            </button>
          </div>
        </div>
        <p className="pb-8 text-center text-[11px] uppercase tracking-[0.2em] text-cream/35">
          Licensed Pharmacy · Professional Healthcare Services
        </p>
      </div>
    </footer>
  );
}
