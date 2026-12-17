import {
  Pill, Heart, Sparkles, Accessibility, Stethoscope, Droplet, Check, Syringe, TestTube, Activity,
  Thermometer, Baby, Briefcase, ArrowRight, CalendarCheck, ArrowUpRight,
} from 'lucide-react';
import PageIntro from '../components/PageIntro';
import Reveal from '../components/Reveal';

interface ServicesPageProps {
  onNavigate: (page: string) => void;
}

type Feature = string | { text: string; comingSoon: boolean };

interface Service {
  icon: typeof Pill;
  title: string;
  description: string;
  image: string;
  imagePosition?: string;
  comingSoon?: boolean;
  features: Feature[];
}

const services: Service[] = [
  {
    icon: Pill,
    title: 'Prescription Medications',
    description: 'Expert prescription filling and medication management services.',
    image: '/prescription-medications.jpg',
    features: [
      'Fast and accurate prescription processing',
      'Medication therapy management',
      'Drug interaction screening',
      'Generic medication alternatives',
      'Automatic refill reminders',
    ],
  },
  {
    icon: Heart,
    title: 'Over-the-Counter (OTC) Products',
    description: 'Comprehensive selection of OTC medications and health products.',
    image: 'https://images.pexels.com/photos/4386466/pexels-photo-4386466.jpeg?auto=compress&cs=tinysrgb&w=800',
    features: [
      'Pain relief medications',
      'Cold and flu remedies',
      'Digestive health products',
      'Allergy medications',
      'First aid supplies',
      'Personal care items',
    ],
  },
  {
    icon: Sparkles,
    title: 'Vitamins & Supplements',
    description: 'Quality vitamins and nutritional supplements for optimal health.',
    image: 'https://images.pexels.com/photos/3683098/pexels-photo-3683098.jpeg?auto=compress&cs=tinysrgb&w=800',
    features: [
      'Multivitamins for all ages',
      'Specialty supplements',
      'Herbal remedies',
      'Sports nutrition',
      'Prenatal vitamins',
      'Expert guidance on supplement use',
    ],
  },
  {
    icon: Accessibility,
    title: 'Walking Aids & Mobility Equipment',
    description: 'Comprehensive range of mobility solutions for enhanced independence.',
    image: '/walking-aids.jpg',
    imagePosition: 'object-center',
    features: [
      'Walking canes and crutches',
      'Walkers and rollators',
      'Wheelchairs',
      'Mobility scooters',
      'Bath safety equipment',
      'Professional fitting and consultation',
    ],
  },
  {
    icon: Stethoscope,
    title: 'Pharmaceutical Counselling',
    description: 'Professional consultation services for all your medication needs.',
    image: '/pharmaceutical-counselling.jpg',
    features: [
      'One-on-one medication consultations',
      'Medication review services',
      'Disease management guidance',
      'Side effect management',
      'Drug interaction counseling',
      'Adherence support and education',
    ],
  },
  {
    icon: Droplet,
    title: 'Skin Care Products',
    description: 'Premium skincare solutions for all skin types and concerns.',
    image: '/skin-care-products.jpg',
    features: [
      'Medical-grade skincare',
      'Anti-aging products',
      'Acne treatment solutions',
      'Moisturizers and cleansers',
      'Sun protection products',
      'Personalized skincare recommendations',
    ],
  },
  {
    icon: Syringe,
    title: 'Immunization Services',
    description: 'Comprehensive vaccination services for all ages.',
    image: '/immunization-services.jpg',
    comingSoon: true,
    features: [
      'Flu shots and seasonal vaccines',
      'Travel vaccinations',
      'Childhood immunizations',
      'Adult vaccines (Shingles, Pneumonia)',
      'COVID-19 vaccinations',
      'Vaccine records and documentation',
    ],
  },
  {
    icon: TestTube,
    title: 'Health Screenings',
    description: 'Professional health monitoring and diagnostic services.',
    image: 'https://images.pexels.com/photos/4226769/pexels-photo-4226769.jpeg?auto=compress&cs=tinysrgb&w=800',
    comingSoon: true,
    features: [
      'Blood pressure monitoring',
      'Blood glucose testing',
      'Cholesterol screening',
      'BMI and weight management',
      'Health risk assessments',
      'Regular health check-ups',
    ],
  },
  {
    icon: Activity,
    title: 'Chronic Disease Management',
    description: 'Specialized support for managing chronic health conditions.',
    image: 'https://images.pexels.com/photos/7659564/pexels-photo-7659564.jpeg?auto=compress&cs=tinysrgb&w=800',
    features: [
      'Diabetes management programs',
      'Hypertension monitoring',
      'Asthma and COPD support',
      'Heart disease management',
      'Medication adherence programs',
      'Lifestyle counseling',
    ],
  },
  {
    icon: Thermometer,
    title: 'Medical Equipment & Supplies',
    description: 'Quality medical devices and home healthcare equipment.',
    image: 'https://images.pexels.com/photos/3825527/pexels-photo-3825527.jpeg?auto=compress&cs=tinysrgb&w=800',
    features: [
      'Blood pressure monitors',
      'Glucose meters and test strips',
      'Thermometers and pulse oximeters',
      'Nebulizers and inhalers',
      'Compression stockings',
      'Wound care supplies',
    ],
  },
  {
    icon: Baby,
    title: 'Mother & Baby Care',
    description: 'Complete care solutions for mothers and infants.',
    image: 'https://images.pexels.com/photos/3845456/pexels-photo-3845456.jpeg?auto=compress&cs=tinysrgb&w=800',
    features: [
      'Prenatal vitamins and supplements',
      'Baby formula and feeding supplies',
      'Diapers and baby care products',
      'Breastfeeding support products',
      { text: 'Postpartum care items', comingSoon: true },
      'Pediatric medications',
    ],
  },
  {
    icon: Briefcase,
    title: 'Corporate Wellness Programs',
    description: 'Customized health solutions for businesses and organizations.',
    image: 'https://images.pexels.com/photos/5327921/pexels-photo-5327921.jpeg?auto=compress&cs=tinysrgb&w=800',
    features: [
      'On-site health screenings',
      'Employee wellness programs',
      'Bulk medication management',
      'Health education seminars',
      'Occupational health services',
      'Corporate health packages',
    ],
  },
];

const benefits = [
  {
    title: 'Insurance Assistance',
    text: 'Help with insurance claims and coverage questions',
    comingSoon: true,
  },
  { title: 'Home Delivery', text: 'Convenient medication delivery to your doorstep' },
  { title: 'Medication Synchronization', text: 'Align all your refills to one convenient date' },
  { title: 'Medication Reviews', text: 'Comprehensive review of all your medications' },
  { title: 'Health Screenings', text: 'Blood pressure and blood glucose monitoring' },
  { title: 'Health Education', text: 'Resources and guidance for better health' },
];

const soonBadge =
  'inline-flex items-center rounded-full bg-citrus/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-pine dark:bg-citrus/15 dark:text-citrus';

export default function ServicesPage({ onNavigate }: ServicesPageProps) {
  const jumpTo = (index: number) =>
    document.getElementById(`service-${index}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  return (
    <div>
      <PageIntro
        eyebrow="Services — 12 ways we care"
        title={
          <>
            Everything your family&apos;s health needs, <em className="italic text-citrus">under one roof.</em>
          </>
        }
        description="Comprehensive pharmaceutical services and quality health products tailored to meet your needs. Browse the directory, then book a consultation with our pharmacists."
      >
        <div className="flex flex-wrap gap-3">
          <button onClick={() => onNavigate('appointment')} className="btn-light">
            <CalendarCheck className="h-4 w-4" aria-hidden="true" />
            Book a consultation
          </button>
          <button onClick={() => onNavigate('refill')} className="btn-outline-light">
            Refill a prescription
          </button>
        </div>
      </PageIntro>

      {/* ============================== DIRECTORY ============================== */}
      <section className="py-16 sm:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-[240px_1fr] lg:gap-16">
          {/* Sticky index */}
          <aside className="hidden lg:block">
            <div className="sticky top-32">
              <p className="eyebrow">Index</p>
              <ol className="mt-5 border-l border-line">
                {services.map((service, index) => (
                  <li key={service.title}>
                    <button
                      onClick={() => jumpTo(index)}
                      className="-ml-px flex w-full items-baseline gap-3 border-l-2 border-transparent px-4 py-2 text-left text-sm text-ink-soft transition-colors hover:border-citrus hover:text-ink"
                    >
                      <span className="font-display text-[11px] tabular-nums">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span>{service.title}</span>
                    </button>
                  </li>
                ))}
              </ol>
              <button onClick={() => onNavigate('appointment')} className="btn-primary mt-7 w-full">
                Book a consultation
              </button>
            </div>
          </aside>

          {/* Services */}
          <div className="space-y-12 sm:space-y-16">
            {services.map((service, index) => (
              <Reveal key={service.title} y={32}>
              <article
                id={`service-${index}`}
                className="scroll-mt-32 grid gap-6 border-b border-line pb-12 last:border-b-0 last:pb-0 sm:grid-cols-[minmax(0,260px)_1fr] sm:gap-8"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-paper-2 sm:aspect-auto sm:h-full sm:min-h-[280px]">
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    className={`absolute inset-0 h-full w-full object-cover ${service.imagePosition ?? 'object-center'}`}
                  />
                </div>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-display text-sm text-ink-soft">
                      Service {String(index + 1).padStart(2, '0')}
                    </span>
                    {service.comingSoon && <span className={soonBadge}>Coming soon</span>}
                  </div>
                  <h2 className="mt-2 font-display text-2xl font-medium leading-tight tracking-[-0.01em] sm:text-3xl">
                    {service.title}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-ink-soft">{service.description}</p>

                  <ul className="mt-6 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                    {service.features.map((feature, fIndex) => {
                      const isSoon = typeof feature !== 'string' && feature.comingSoon;
                      const text = typeof feature === 'string' ? feature : feature.text;
                      return (
                        <li key={fIndex} className="flex items-start gap-2.5 text-sm leading-relaxed">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-citrus" aria-hidden="true" />
                          <span>
                            {text}
                            {isSoon && <span className={`ml-2 ${soonBadge}`}>Coming soon</span>}
                          </span>
                        </li>
                      );
                    })}
                  </ul>

                  <button onClick={() => onNavigate('appointment')} className="link-line mt-7">
                    Book a consultation
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============================== ADDITIONAL BENEFITS ============================== */}
      <section className="border-y border-line bg-paper-2/40 py-16 sm:py-24">
        <div className="wrap">
          <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow">Beyond the shelf</p>
              <h2 className="mt-4 max-w-xl font-display text-3xl font-medium leading-[1.08] tracking-[-0.02em] sm:text-4xl">
                Additional services <em className="italic text-pine dark:text-citrus">&amp; benefits</em>
              </h2>
            </div>
            <p className="max-w-sm text-base leading-relaxed text-ink-soft">
              Little extras that make managing your health simpler, from the counter to your doorstep.
            </p>
          </Reveal>

          <Reveal className="mt-10 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((benefit) => (
              <div key={benefit.title} className="flex items-start gap-3 bg-paper p-6">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-pine/10 text-pine dark:bg-citrus/15 dark:text-citrus">
                  <Check className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="flex flex-wrap items-center gap-2 font-display text-lg font-medium leading-tight">
                    {benefit.title}
                    {benefit.comingSoon && <span className={soonBadge}>Coming soon</span>}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">{benefit.text}</p>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ============================== CLOSING CTA ============================== */}
      <section className="relative overflow-hidden bg-pine text-cream">
        <div className="dotgrid pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
        <Reveal className="wrap relative py-16 text-center sm:py-24">
          <p className="eyebrow justify-center text-cream/70">One counter, every need</p>
          <h2 className="mx-auto mt-4 max-w-2xl font-display text-4xl font-medium leading-[1.05] tracking-[-0.02em] sm:text-5xl">
            Ready to get started?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-cream/70 sm:text-lg">
            Contact us today to learn more about our services or schedule a consultation.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <button onClick={() => onNavigate('appointment')} className="btn-light !px-7 !py-3.5">
              Book consultation
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button onClick={() => onNavigate('contact')} className="btn-outline-light !px-7 !py-3.5">
              Contact us
            </button>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
