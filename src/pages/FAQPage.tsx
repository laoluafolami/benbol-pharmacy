import { Plus, Minus, Search, Phone, MessageSquare, ArrowRight } from 'lucide-react';
import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import PageIntro from '../components/PageIntro';
import Reveal, { EASE } from '../components/Reveal';

interface FAQPageProps {
  onNavigate: (page: string) => void;
}

type Category = { category: string; questions: { question: string; answer: string }[] };

const faqs: Category[] = [
    {
      category: 'Prescriptions & Refills',
      questions: [
        {
          question: 'How do I refill my prescription?',
          answer:
            'You can refill your prescription by visiting our pharmacy in person, calling us at 09167858034, or using our online prescription refill form. Please have your prescription number ready when requesting a refill.',
        },
        {
          question: 'How long does it take to fill a prescription?',
          answer:
            'Most prescriptions are filled within 15-30 minutes. For new prescriptions or those requiring special preparation, it may take up to an hour. We will notify you when your prescription is ready for pickup.',
        },
        {
          question: 'Can I transfer my prescriptions from another pharmacy?',
          answer:
            'Yes, we can easily transfer your prescriptions from another pharmacy. Simply provide us with your current pharmacy information and prescription details, and we will handle the transfer process for you.',
        },
        {
          question: 'Do you offer automatic refill reminders?',
          answer:
            'Yes, we offer automatic refill reminder services. We can contact you via phone, text, or email when your prescription is due for a refill, helping you stay on track with your medications.',
        },
      ],
    },
    {
      category: 'Insurance & Payment',
      questions: [
        {
          question: 'Do you accept insurance?',
          answer:
            'Yes, we accept most major insurance plans. Please bring your insurance card with you, and we will verify your coverage and process your claims. Contact us to confirm if we accept your specific insurance provider.',
        },
        {
          question: 'What if my insurance does not cover my medication?',
          answer:
            'If your insurance does not cover a medication, we can help you explore alternative options, such as generic equivalents or manufacturer discount programs. Our pharmacists can also contact your doctor to discuss therapeutic alternatives.',
        },
        {
          question: 'What payment methods do you accept?',
          answer:
            'We accept cash, credit cards, debit cards, and mobile payment options. We also work with various insurance providers and can assist with insurance claims processing.',
        },
      ],
    },
    {
      category: 'Services & Products',
      questions: [
        {
          question: 'Do you offer medication counseling?',
          answer:
            'Yes, our licensed pharmacists provide comprehensive medication counseling services. We can explain how to take your medications, potential side effects, drug interactions, and answer any questions you may have.',
        },
        {
          question: 'Can I get over-the-counter medication recommendations?',
          answer:
            'Absolutely! Our pharmacists are available to recommend appropriate over-the-counter medications for common ailments and can help you choose the right product for your needs.',
        },
        {
          question: 'Do you provide home delivery services?',
          answer:
            'Yes, we offer home delivery services for medications and health products within our service area. Contact us to learn more about delivery options, fees, and scheduling.',
        },
        {
          question: 'Do you carry medical equipment and mobility aids?',
          answer:
            'Yes, we stock a variety of medical equipment including walking aids, canes, crutches, walkers, and other mobility devices. Our staff can help you select the right equipment and provide proper fitting.',
        },
      ],
    },
    {
      category: 'General Questions',
      questions: [
        {
          question: 'What are your hours of operation?',
          answer:
            'We are open Monday through Saturday from 8:00 AM to 8:00 PM. Please note that hours may vary on holidays.',
        },
        {
          question: 'Do I need an appointment for pharmaceutical counseling?',
          answer:
            'While walk-ins are welcome, we recommend scheduling an appointment for pharmaceutical counseling to ensure you receive dedicated one-on-one time with our pharmacist.',
        },
        {
          question: 'Can I speak to a pharmacist over the phone?',
          answer:
            'Yes, our pharmacists are available to answer questions over the phone during business hours. Call us at 09167858034 and ask to speak with a pharmacist.',
        },
        {
          question: 'How should I store my medications?',
          answer:
            'Most medications should be stored at room temperature in a cool, dry place away from direct sunlight. Avoid storing medications in bathrooms or kitchens where heat and moisture can affect them. Always check the label for specific storage instructions.',
        },
      ],
    },
    {
      category: 'Safety & Privacy',
      questions: [
        {
          question: 'How do you protect my privacy?',
          answer:
            'We are committed to protecting your privacy and comply with all HIPAA regulations. Your personal health information is kept confidential and secure. We never share your information without your explicit consent, except as required by law.',
        },
        {
          question: 'What should I do if I miss a dose of my medication?',
          answer:
            'If you miss a dose, do not double up on your next dose unless instructed by your doctor. Contact our pharmacist for guidance on what to do if you miss a dose of your specific medication.',
        },
        {
          question: 'What should I do with expired or unused medications?',
          answer:
            'Do not flush medications down the toilet or throw them in the trash. Bring your expired or unused medications to our pharmacy for safe disposal through our medication take-back program.',
        },
      ],
    },
  ];

export default function FAQPage({ onNavigate }: FAQPageProps) {
  const [openQuestion, setOpenQuestion] = useState<string | null>(faqs[0].questions[0].question);
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return faqs;
    return faqs
      .map((category) => ({
        ...category,
        questions: category.questions.filter(
          (faq) => faq.question.toLowerCase().includes(q) || faq.answer.toLowerCase().includes(q)
        ),
      }))
      .filter((category) => category.questions.length > 0);
  }, [query]);

  const totalQuestions = faqs.reduce((sum, category) => sum + category.questions.length, 0);
  const searching = query.trim().length > 0;

  const jumpTo = (index: number) =>
    document.getElementById(`faq-cat-${index}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  return (
    <div>
      <PageIntro
        eyebrow={`FAQ — ${totalQuestions} answers, one place`}
        title={
          <>
            Frequently asked <em className="italic text-citrus">questions.</em>
          </>
        }
        description="Find answers to common questions about our services, prescriptions, and pharmacy policies."
      >
        <label className="relative block w-full max-w-md">
          <span className="sr-only">Search the FAQs</span>
          <Search
            className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search questions, e.g. refills, insurance…"
            className="w-full rounded-full border border-transparent bg-paper py-3 pl-11 pr-4 text-sm text-ink placeholder:text-ink-soft/70 focus:border-citrus focus:outline-none focus:ring-2 focus:ring-citrus/30"
          />
        </label>
      </PageIntro>

      {/* ============================== FAQ LIST ============================== */}
      <section className="py-16 sm:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-[220px_1fr] lg:gap-16">
          {!searching && (
            <aside className="hidden lg:block">
              <div className="sticky top-32">
                <p className="eyebrow">Topics</p>
                <ol className="mt-5 border-l border-line">
                  {faqs.map((category, index) => (
                    <li key={category.category}>
                      <button
                        onClick={() => jumpTo(index)}
                        className="-ml-px flex w-full items-baseline justify-between gap-3 border-l-2 border-transparent px-4 py-2 text-left text-sm text-ink-soft transition-colors hover:border-citrus hover:text-ink"
                      >
                        <span>{category.category}</span>
                        <span className="font-display text-[11px] tabular-nums">{category.questions.length}</span>
                      </button>
                    </li>
                  ))}
                </ol>
              </div>
            </aside>
          )}

          <div className={searching ? 'mx-auto w-full max-w-3xl' : ''}>
            {searching && (
              <p className="mb-8 text-sm text-ink-soft">
                {filtered.reduce((sum, category) => sum + category.questions.length, 0)} result
                {filtered.reduce((sum, category) => sum + category.questions.length, 0) === 1 ? '' : 's'} for{' '}
                <span className="font-semibold text-ink">“{query.trim()}”</span>
              </p>
            )}

            {filtered.length === 0 ? (
              <div className="rounded-3xl border border-line bg-paper-2/40 p-10 text-center">
                <p className="font-display text-2xl font-medium">No answers match that search.</p>
                <p className="mt-2 text-sm text-ink-soft">
                  Try a different word, or call us on 09167858034 — a pharmacist will be glad to help.
                </p>
                <button onClick={() => setQuery('')} className="btn-ghost mt-6">
                  Clear search
                </button>
              </div>
            ) : (
              <div className="space-y-14">
                {filtered.map((category) => {
                  const originalIndex = faqs.findIndex((item) => item.category === category.category);
                  return (
                    <motion.div
                      key={category.category}
                      id={`faq-cat-${originalIndex}`}
                      layout="position"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.1 }}
                      transition={{ duration: 0.6, ease: EASE }}
                      className="scroll-mt-32"
                    >
                      <h2 className="font-display text-2xl font-medium leading-tight tracking-[-0.01em] sm:text-3xl">
                        {category.category}
                      </h2>
                      <dl className="mt-4 border-t border-line">
                        {category.questions.map((faq) => {
                          const isOpen = openQuestion === faq.question;
                          const answerId = `faq-answer-${faq.question.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}`;
                          return (
                            <div key={faq.question} className="border-b border-line">
                              <dt>
                                <button
                                  onClick={() => setOpenQuestion(isOpen ? null : faq.question)}
                                  aria-expanded={isOpen}
                                  aria-controls={answerId}
                                  className="group flex w-full items-start justify-between gap-6 py-5 text-left"
                                >
                                  <span className="text-base font-semibold leading-snug text-ink sm:text-lg">
                                    {faq.question}
                                  </span>
                                  <span
                                    className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                                      isOpen
                                        ? 'border-pine bg-pine text-cream dark:border-citrus dark:bg-citrus dark:text-pine-deep'
                                        : 'border-line text-ink-soft group-hover:border-citrus group-hover:text-ink'
                                    }`}
                                    aria-hidden="true"
                                  >
                                    {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                                  </span>
                                </button>
                              </dt>
                              <AnimatePresence initial={false}>
                                {isOpen && (
                                  <motion.dd
                                    id={answerId}
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 'auto', opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.35, ease: EASE }}
                                    className="overflow-hidden"
                                  >
                                    <div className="max-w-3xl pb-6 pr-12 text-base leading-relaxed text-ink-soft">
                                      {faq.answer}
                                    </div>
                                  </motion.dd>
                                )}
                              </AnimatePresence>
                            </div>
                          );
                        })}
                      </dl>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ============================== STILL HAVE QUESTIONS ============================== */}
      <section className="border-t border-line bg-paper-2/40 py-16 sm:py-24">
        <div className="wrap">
          <Reveal className="mx-auto max-w-4xl rounded-[2rem] bg-pine-deep px-8 py-12 text-center text-cream sm:px-12">
            <p className="eyebrow justify-center text-cream/70">We're here to help</p>
            <h2 className="mx-auto mt-4 max-w-xl font-display text-4xl font-medium leading-[1.05] tracking-[-0.02em] sm:text-5xl">
              Still have <em className="italic text-citrus">questions?</em>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-cream/70 sm:text-lg">
              Our team is here to help. Contact us and we'll be happy to assist you.
            </p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <a href="tel:09167858034" className="btn-light">
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call us: 09167858034
              </a>
              <button onClick={() => onNavigate('contact')} className="btn-outline-light">
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
                Send a message
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
