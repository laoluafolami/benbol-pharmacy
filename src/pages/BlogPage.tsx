import { Calendar, Clock, Phone, ArrowUpRight, Mail } from 'lucide-react';
import { useMemo, useState } from 'react';
import { supabase } from '../lib/supabase';
import { motion } from 'framer-motion';
import PageIntro from '../components/PageIntro';
import Reveal, { EASE } from '../components/Reveal';

interface BlogPageProps {
  onNavigate?: (page: string) => void;
}

interface Article {
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
}

const articles: Article[] = [
  {
    title: 'Understanding Your Prescription Medications',
    excerpt:
      'Learn how to properly read prescription labels, understand dosage instructions, and manage your medications safely.',
    category: 'Medication Safety',
    date: 'December 1, 2024',
    readTime: '5 min read',
    image: 'https://images.pexels.com/photos/3683041/pexels-photo-3683041.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    title: 'The Importance of Medication Adherence',
    excerpt:
      'Discover why taking medications as prescribed is crucial for treatment success and tips to help you stay on track.',
    category: 'Health Tips',
    date: 'November 28, 2024',
    readTime: '4 min read',
    image: 'https://images.pexels.com/photos/3683098/pexels-photo-3683098.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    title: 'Common Drug Interactions to Avoid',
    excerpt:
      'Essential information about potential drug interactions and how to prevent dangerous combinations.',
    category: 'Medication Safety',
    date: 'November 25, 2024',
    readTime: '6 min read',
    image: 'https://images.pexels.com/photos/4386466/pexels-photo-4386466.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    title: 'Choosing the Right Vitamins and Supplements',
    excerpt:
      'A comprehensive guide to selecting quality vitamins and supplements that meet your nutritional needs.',
    category: 'Wellness',
    date: 'November 20, 2024',
    readTime: '7 min read',
    image: 'https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    title: 'Managing Chronic Conditions with Medication',
    excerpt:
      'How to effectively manage chronic conditions like diabetes and hypertension through proper medication use.',
    category: 'Disease Management',
    date: 'November 15, 2024',
    readTime: '8 min read',
    image: 'https://images.pexels.com/photos/5327584/pexels-photo-5327584.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    title: 'Seasonal Allergies: Prevention and Treatment',
    excerpt:
      'Everything you need to know about managing seasonal allergies, from prevention to effective treatment options.',
    category: 'Health Tips',
    date: 'November 10, 2024',
    readTime: '5 min read',
    image: 'https://images.pexels.com/photos/4386467/pexels-photo-4386467.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    title: 'Safe Storage of Medications at Home',
    excerpt:
      'Best practices for storing medications properly to maintain their effectiveness and keep your family safe.',
    category: 'Medication Safety',
    date: 'November 5, 2024',
    readTime: '4 min read',
    image: 'https://images.pexels.com/photos/4021773/pexels-photo-4021773.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    title: 'Understanding Generic vs. Brand Name Medications',
    excerpt:
      'Learn about the differences between generic and brand name medications and how they can affect your treatment.',
    category: 'Medication Info',
    date: 'November 1, 2024',
    readTime: '6 min read',
    image: 'https://images.pexels.com/photos/3683056/pexels-photo-3683056.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    title: 'Skincare Tips for Healthy, Radiant Skin',
    excerpt:
      'Expert advice on building an effective skincare routine and choosing the right products for your skin type.',
    category: 'Skincare',
    date: 'October 28, 2024',
    readTime: '7 min read',
    image: 'https://images.pexels.com/photos/3762882/pexels-photo-3762882.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
];

const categories = ['All', ...Array.from(new Set(articles.map((article) => article.category)))];

function ArticleMeta({ article }: { article: Article }) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-ink-soft">
      <span className="inline-flex items-center rounded-full bg-pine/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-pine dark:bg-citrus/15 dark:text-citrus">
        {article.category}
      </span>
      <span className="inline-flex items-center gap-1.5">
        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
        {article.date}
      </span>
      <span className="inline-flex items-center gap-1.5">
        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
        {article.readTime}
      </span>
    </div>
  );
}

export default function BlogPage({ onNavigate }: BlogPageProps) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const visibleArticles = useMemo(
    () => (activeCategory === 'All' ? articles : articles.filter((article) => article.category === activeCategory)),
    [activeCategory]
  );
  const [featured, ...rest] = visibleArticles;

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

      const { error } = await supabase.from('newsletter_subscribers').insert([{ email, full_name: '' }]);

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

  const messageTone = message.includes('Success')
    ? 'border-pine/30 bg-pine/10 text-pine dark:border-citrus/30 dark:bg-citrus/10 dark:text-citrus'
    : 'border-citrus/50 bg-citrus/15 text-ink';

  return (
    <div>
      <PageIntro
        eyebrow="Health resources — Learn & grow"
        title={
          <>
            Expert advice for <em className="italic text-citrus">informed decisions.</em>
          </>
        }
        description="Expert advice and information to help you make informed decisions about your health — written by our pharmacists, for you and your family."
      />

      {/* ============================== ARTICLES ============================== */}
      <section className="py-16 sm:py-24">
        <div className="wrap">
          {/* Category filter */}
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter articles by category">
            {categories.map((category) => {
              const active = category === activeCategory;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                    active
                      ? 'border-pine bg-pine text-cream dark:border-citrus dark:bg-citrus dark:text-pine-deep'
                      : 'border-line text-ink-soft hover:border-citrus hover:text-ink'
                  }`}
                >
                  {category}
                </button>
              );
            })}
            <span className="ml-auto text-sm text-ink-soft">
              {visibleArticles.length} article{visibleArticles.length === 1 ? '' : 's'}
            </span>
          </div>

          {/* Featured article */}
          {featured && (
            <motion.article
              key={featured.title}
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: EASE }}
              className="mt-10 grid overflow-hidden rounded-[2rem] border border-line bg-paper-2/30 lg:grid-cols-[1.15fr_1fr]"
            >
              <div className="relative aspect-[16/10] lg:aspect-auto lg:min-h-[380px]">
                <img
                  src={featured.image}
                  alt={featured.title}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-col justify-center p-8 sm:p-10 lg:p-12">
                <p className="eyebrow">Featured read</p>
                <h2 className="mt-4 font-display text-3xl font-medium leading-[1.08] tracking-[-0.02em] sm:text-4xl">
                  {featured.title}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-ink-soft">{featured.excerpt}</p>
                <div className="mt-6">
                  <ArticleMeta article={featured} />
                </div>
              </div>
            </motion.article>
          )}

          {/* Grid */}
          {rest.length > 0 && (
            <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((article, i) => (
                <motion.article
                  key={article.title}
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.6, delay: (i % 3) * 0.08, ease: EASE }}
                  className="group"
                >
                  <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-paper-2">
                    <img
                      src={article.image}
                      alt={article.title}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="mt-5">
                    <ArticleMeta article={article} />
                    <h2 className="mt-3 font-display text-xl font-medium leading-snug tracking-[-0.01em]">
                      {article.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft">{article.excerpt}</p>
                  </div>
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ============================== NEWSLETTER ============================== */}
      <section className="border-y border-line bg-paper-2/40 py-16 sm:py-24">
        <div className="wrap">
          <Reveal className="relative mx-auto max-w-4xl overflow-hidden rounded-[2rem] bg-pine-deep px-8 py-12 text-cream sm:px-12">
            <div className="dotgrid pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
            <div className="relative grid gap-8 md:grid-cols-[1fr_1.1fr] md:items-center">
              <div>
                <p className="eyebrow text-cream/70">Newsletter</p>
                <h2 className="mt-4 font-display text-3xl font-medium leading-[1.08] tracking-[-0.02em] sm:text-4xl">
                  Stay <em className="italic text-citrus">informed</em>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-cream/70">
                  Subscribe to receive the latest health tips and pharmacy updates directly in your inbox.
                </p>
              </div>
              <div>
                <form onSubmit={handleNewsletterSubmit} className="flex flex-col gap-3 sm:flex-row">
                  <label className="relative flex-1">
                    <span className="sr-only">Email address</span>
                    <Mail
                      className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft"
                      aria-hidden="true"
                    />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email address"
                      required
                      className="w-full rounded-full border border-transparent bg-paper py-3.5 pl-11 pr-4 text-sm text-ink placeholder:text-ink-soft/70 focus:border-citrus focus:outline-none focus:ring-2 focus:ring-citrus/30"
                    />
                  </label>
                  <button type="submit" disabled={loading} className="btn-citrus whitespace-nowrap disabled:opacity-60">
                    {loading ? 'Subscribing…' : 'Subscribe'}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </form>
                {message && (
                  <p
                    role="status"
                    className={`mt-4 inline-flex rounded-full border px-4 py-2 text-sm font-medium ${messageTone}`}
                  >
                    {message}
                  </p>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============================== CLOSING CTA ============================== */}
      <section className="py-16 sm:py-24">
        <Reveal className="wrap text-center">
          <p className="eyebrow justify-center">Talk to a pharmacist</p>
          <h2 className="mx-auto mt-4 max-w-2xl font-display text-4xl font-medium leading-[1.05] tracking-[-0.02em] sm:text-5xl">
            Have a <em className="italic text-pine dark:text-citrus">health question?</em>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-ink-soft sm:text-lg">
            Our pharmacists are here to provide expert guidance and answer your questions.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <a href="tel:09167858034" className="btn-primary">
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call us: 09167858034
            </a>
            <button onClick={() => onNavigate?.('contact')} className="btn-ghost">
              Send a message
            </button>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
