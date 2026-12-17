import {
  Phone, Mail, MapPin, Clock, Send, Facebook, Instagram, Twitter, Linkedin, MessageCircle, ArrowUpRight,
} from 'lucide-react';
import { useState } from 'react';
import { supabase } from '../lib/supabase';
import PageIntro from '../components/PageIntro';
import Reveal from '../components/Reveal';

const socials = [
  { label: 'Facebook', href: 'https://facebook.com/benbolpharmacy', Icon: Facebook },
  { label: 'Instagram', href: 'https://instagram.com/benbolpharmacy', Icon: Instagram },
  { label: 'Twitter', href: 'https://twitter.com/benbolpharmacy', Icon: Twitter },
  { label: 'LinkedIn', href: 'https://linkedin.com/company/benbolpharmacy', Icon: Linkedin },
  { label: 'WhatsApp', href: 'https://wa.me/2349167858304', Icon: MessageCircle },
];

const directionsUrl =
  'https://www.google.com/maps/search/?api=1&query=Benbol+Pharmacy+Vickie%27s+Plaza+Lekki-Epe+Expressway+Sun+View+2nd+gate+Bus+stop+Opposite+Peace+Garden+%26+Crown+Estates+Sangotedo+Lagos';

const labelClass = 'mb-2 block text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-soft';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSubmitMessage('');

    try {
      const { error } = await supabase.from('contact_submissions').insert([formData]);

      if (error) throw error;

      setSubmitMessage('Thank you for contacting us! We will get back to you soon.');
      setFormData({
        full_name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
      });
    } catch (error) {
      setSubmitMessage('Failed to send message. Please try again or call us directly.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div>
      <PageIntro
        eyebrow="Contact — We're here to help"
        title={
          <>
            Let&apos;s talk about <em className="italic text-citrus">your health.</em>
          </>
        }
        description="We're here to help. Reach out to us with any questions or concerns — by phone, email, message or in person at the counter."
      />

      {/* ============================== GET IN TOUCH ============================== */}
      <section className="py-16 sm:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          {/* Contact details */}
          <Reveal>
            <p className="eyebrow">Get in touch</p>
            <h2 className="mt-4 font-display text-4xl font-medium leading-[1.05] tracking-[-0.02em] sm:text-5xl">
              Call, write or <em className="italic text-pine dark:text-citrus">visit us.</em>
            </h2>

            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              <div className="border-t border-line pt-5">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-pine/10 text-pine dark:bg-citrus/15 dark:text-citrus">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-soft">Phone</h3>
                <a
                  href="tel:09167858034"
                  className="mt-1.5 block font-display text-2xl font-medium text-ink transition-colors hover:text-pine dark:hover:text-citrus"
                >
                  09167858034
                </a>
                <p className="mt-1 text-sm text-ink-soft">Available during business hours</p>
              </div>

              <div className="border-t border-line pt-5">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-pine/10 text-pine dark:bg-citrus/15 dark:text-citrus">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-soft">Email</h3>
                <a
                  href="mailto:benbolglobal@gmail.com"
                  className="mt-1.5 block break-all font-display text-xl font-medium text-ink transition-colors hover:text-pine dark:hover:text-citrus"
                >
                  benbolglobal@gmail.com
                </a>
                <p className="mt-1 text-sm text-ink-soft">We&apos;ll respond within 24 hours</p>
              </div>

              <div className="border-t border-line pt-5">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-pine/10 text-pine dark:bg-citrus/15 dark:text-citrus">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-soft">Location</h3>
                <address className="mt-1.5 text-sm not-italic leading-relaxed text-ink">
                  <span className="block font-semibold">Benbol Pharmacy</span>
                  Vickie&apos;s Plaza, Lekki-Epe Expressway
                  <br />
                  Sun View 2nd gate Bus stop
                  <br />
                  Opposite Peace Garden &amp; Crown Estates
                  <br />
                  Sangotedo, Lagos
                </address>
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-line mt-3"
                >
                  Get directions
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              <div className="border-t border-line pt-5">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-pine/10 text-pine dark:bg-citrus/15 dark:text-citrus">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-soft">
                  Business hours
                </h3>
                <p className="mt-1.5 text-base font-medium text-ink">Monday – Saturday</p>
                <p className="text-sm text-ink-soft">8:00 AM – 8:00 PM</p>
              </div>
            </div>

            {/* Socials */}
            <div className="mt-10 border-t border-line pt-6">
              <p className="text-sm text-ink-soft">
                Follow us on social media for health tips and updates.
              </p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {socials.map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink-soft transition-colors hover:border-pine hover:bg-pine hover:text-cream dark:hover:border-citrus dark:hover:bg-citrus dark:hover:text-pine-deep"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>

            {/* Emergency */}
            <div className="mt-8 rounded-3xl border border-citrus/50 bg-citrus/10 p-6">
              <h3 className="font-display text-lg font-medium text-ink">Emergency contact</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                For Lagos State emergency medical services, call the main toll-free numbers{' '}
                <span className="font-semibold text-ink">767</span> or{' '}
                <span className="font-semibold text-ink">112</span>, which connect to LASAMBUS (Lagos State
                Ambulance Service) and LASEMA (Lagos State Emergency Management Agency) for medical and disaster
                response. You can also try the dedicated hotline{' '}
                <span className="font-semibold text-ink">123</span> for the Ministry of Health&apos;s Emergency
                Medical Services (LASEMS) or private services like Emergency Response Africa at{' '}
                <span className="font-semibold text-ink">080002255372</span>.
              </p>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={0.12} className="rounded-[2rem] border border-line bg-paper-2/40 p-6 sm:p-10">
            <p className="eyebrow">Send a message</p>
            <h2 className="mt-4 font-display text-3xl font-medium leading-[1.08] tracking-[-0.02em] sm:text-4xl">
              How can we help?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              Fill out the form below and we&apos;ll get back to you shortly.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div>
                <label htmlFor="full_name" className={labelClass}>
                  Full name *
                </label>
                <input
                  type="text"
                  id="full_name"
                  name="full_name"
                  value={formData.full_name}
                  onChange={handleChange}
                  required
                  autoComplete="name"
                  className="field"
                />
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="email" className={labelClass}>
                    Email address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    autoComplete="email"
                    className="field"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className={labelClass}>
                    Phone number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    autoComplete="tel"
                    className="field"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className={labelClass}>
                  Subject *
                </label>
                <select
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="field"
                >
                  <option value="">Select a subject</option>
                  <option value="General Inquiry">General Inquiry</option>
                  <option value="Prescription Question">Prescription Question</option>
                  <option value="Product Availability">Product Availability</option>
                  <option value="Insurance Question">Insurance Question</option>
                  <option value="Feedback">Feedback</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className={labelClass}>
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="field resize-y"
                />
              </div>

              <button type="submit" disabled={loading} className="btn-primary w-full disabled:opacity-60">
                <span>{loading ? 'Sending…' : 'Send message'}</span>
                <Send className="h-4 w-4" aria-hidden="true" />
              </button>

              {submitMessage && (
                <p
                  role="status"
                  className={`rounded-2xl border px-4 py-3 text-sm font-medium ${
                    submitMessage.includes('Thank you')
                      ? 'border-pine/30 bg-pine/10 text-pine dark:border-citrus/30 dark:bg-citrus/10 dark:text-citrus'
                      : 'border-red-300 bg-red-50 text-red-800 dark:border-red-800 dark:bg-red-950/40 dark:text-red-300'
                  }`}
                >
                  {submitMessage}
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </section>

      {/* ============================== MAP ============================== */}
      <section className="border-t border-line bg-paper-2/40 py-16 sm:py-24">
        <div className="wrap">
          <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow">Visit the counter</p>
              <h2 className="mt-4 font-display text-4xl font-medium leading-[1.05] tracking-[-0.02em] sm:text-5xl">
                Find us <em className="italic text-pine dark:text-citrus">here.</em>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-ink-soft">
              Benbol Pharmacy, Vickie&apos;s Plaza, Lekki-Epe Expressway, Sun View 2nd gate Bus stop, Opposite Peace
              Garden &amp; Crown Estates, Sangotedo, Lagos.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="mt-10 h-96 overflow-hidden rounded-[2rem] border border-line shadow-lift">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3964.7!2d3.638805556!3d6.470805556!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zNsKwMjgnMTQuOSJOIDPCsDM4JzE5LjciRQ!5e0!3m2!1sen!2sng!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Benbol Pharmacy Location"
            />
          </Reveal>
        </div>
      </section>
    </div>
  );
}
