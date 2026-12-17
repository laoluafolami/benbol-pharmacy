import { Target, Heart, Award, Users, ArrowUpRight, MapPin } from 'lucide-react';
import PageIntro from '../components/PageIntro';
import Reveal from '../components/Reveal';

interface AboutPageProps {
  onNavigate?: (page: string) => void;
}

const values = [
  {
    icon: Heart,
    title: 'Patient-Centered Care',
    description: 'We prioritize your health and wellbeing above all else, providing personalized attention to each customer.',
  },
  {
    icon: Award,
    title: 'Professional Excellence',
    description: 'Our team of licensed pharmacists maintains the highest standards of pharmaceutical care and expertise.',
  },
  {
    icon: Users,
    title: 'Community Focus',
    description: 'We are deeply committed to serving our community and building lasting relationships with our customers.',
  },
  {
    icon: Target,
    title: 'Quality Assurance',
    description: 'We source only the highest quality products and ensure strict adherence to safety standards.',
  },
];

const team = [
  {
    name: 'Dr. Emmanuel Benbol',
    role: 'Chief Pharmacist',
    credentials: 'PharmD, RPh',
    description: 'Over 15 years of experience in community pharmacy and pharmaceutical care.',
  },
  {
    name: 'Pharm. Joy Adebayo',
    role: 'Senior Pharmacist',
    credentials: 'B.Pharm, RPh',
    description: 'Specializes in medication therapy management and patient counseling.',
  },
  {
    name: 'Pharm. David Okafor',
    role: 'Clinical Pharmacist',
    credentials: 'PharmD, RPh',
    description: 'Expert in chronic disease management and pharmaceutical consultation.',
  },
];

const stats = [
  { value: '15+', label: 'Years of experience' },
  { value: '5000+', label: 'Satisfied customers' },
  { value: '100%', label: 'Licensed & certified' },
];

export default function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div>
      <PageIntro
        eyebrow="About us — Our story"
        title={
          <>
            Committed to excellence in <em className="italic text-citrus">pharmaceutical care.</em>
          </>
        }
        description="Founded with a vision to provide accessible, professional pharmaceutical care to our community, Benbol Pharmacy has grown to become a trusted name in healthcare services."
      />

      {/* ============================== STORY ============================== */}
      <section className="py-16 sm:py-24">
        <div className="wrap grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow">Our story</p>
            <h2 className="mt-4 font-display text-4xl font-medium leading-[1.05] tracking-[-0.02em] sm:text-5xl">
              A community pharmacy, built on <em className="italic text-pine dark:text-citrus">genuine compassion.</em>
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-ink-soft">
              <p>
                Founded with a vision to provide accessible, professional pharmaceutical care to our community,
                Benbol Pharmacy has grown to become a trusted name in healthcare services.
              </p>
              <p>
                Our journey began with a simple mission: to ensure that every person who walks through our doors
                receives not just medications, but comprehensive care, expert guidance, and genuine compassion.
              </p>
              <p>
                Today, we continue to uphold these values while expanding our services to meet the evolving
                healthcare needs of our community. From prescription medications to wellness products, mobility
                aids to skincare solutions, we are here to support your health journey every step of the way.
              </p>
            </div>
          </Reveal>

          <Reveal x={24} y={0} delay={0.1} className="relative">
            <div className="absolute -left-4 -top-4 h-full w-full rounded-[2rem] border border-line" aria-hidden="true" />
            <img
              src="https://images.pexels.com/photos/356054/pexels-photo-356054.jpeg?auto=compress&cs=tinysrgb&w=900"
              alt="Modern pharmacy storefront"
              loading="lazy"
              className="relative aspect-[4/3] w-full rounded-[2rem] object-cover shadow-lift"
            />
            <div className="absolute -bottom-6 left-6 flex items-center gap-2.5 rounded-full bg-pine-deep px-5 py-3 text-cream shadow-seal">
              <MapPin className="h-4 w-4 text-citrus" aria-hidden="true" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em]">Sangotedo, Lagos</span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============================== MISSION & VISION ============================== */}
      <section className="border-y border-line bg-paper-2/40 py-16 sm:py-24">
        <div className="wrap">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="eyebrow justify-center">What drives us</p>
            <h2 className="mt-4 font-display text-4xl font-medium leading-[1.05] tracking-[-0.02em] sm:text-5xl">
              Our mission &amp; vision
            </h2>
          </Reveal>

          <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-2">
            <Reveal x={-20} y={16} className="relative overflow-hidden rounded-3xl bg-pine-deep p-8 text-cream shadow-lift sm:p-10">
              <div className="dotgrid pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
              <div className="relative">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-citrus text-pine-deep">
                  <Target className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-6 font-display text-2xl font-medium sm:text-3xl">
                  Our <em className="italic text-citrus">Mission</em>
                </h3>
                <p className="mt-4 text-base leading-relaxed text-cream/75">
                  To provide exceptional pharmaceutical care and quality health products while building lasting
                  relationships with our customers through personalized service, professional expertise, and
                  unwavering commitment to their wellbeing.
                </p>
              </div>
            </Reveal>

            <Reveal x={20} y={16} delay={0.1} className="rounded-3xl border border-line p-8 sm:p-10">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-pine/10 text-pine dark:bg-citrus/15 dark:text-citrus">
                <Award className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-6 font-display text-2xl font-medium sm:text-3xl">
                Our <em className="italic text-pine dark:text-citrus">Vision</em>
              </h3>
              <p className="mt-4 text-base leading-relaxed text-ink-soft">
                To be the most trusted and preferred community pharmacy, recognized for our excellence in
                pharmaceutical care, innovation in health services, and positive impact on the health and wellness
                of the communities we serve.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============================== VALUES ============================== */}
      <section className="py-16 sm:py-24">
        <div className="wrap">
          <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow">What we stand for</p>
              <h2 className="mt-4 max-w-xl font-display text-4xl font-medium leading-[1.05] tracking-[-0.02em] sm:text-5xl">
                Our core <em className="italic text-pine dark:text-citrus">values</em>
              </h2>
            </div>
            <p className="max-w-sm text-base leading-relaxed text-ink-soft">
              The principles that guide everything we do — at the counter and in the community.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <Reveal key={value.title} delay={index * 0.08} className="border-t border-line pt-6">
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-pine/10 text-pine dark:bg-citrus/15 dark:text-citrus">
                    <value.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-display text-sm text-ink-soft">0{index + 1}</span>
                </div>
                <h3 className="mt-5 font-display text-xl font-medium leading-tight">{value.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{value.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============================== TEAM ============================== */}
      <section className="border-y border-line bg-paper-2/40 py-16 sm:py-24">
        <div className="wrap">
          <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow">The people behind the counter</p>
              <h2 className="mt-4 max-w-xl font-display text-4xl font-medium leading-[1.05] tracking-[-0.02em] sm:text-5xl">
                Meet our <em className="italic text-pine dark:text-citrus">pharmacists</em>
              </h2>
            </div>
            <p className="max-w-sm text-base leading-relaxed text-ink-soft">
              Licensed, experienced and always happy to answer a question about your medication.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {team.map((member, i) => (
              <Reveal key={member.name} delay={i * 0.1}>
              <article className="flex h-full flex-col rounded-3xl border border-line bg-paper p-8">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-pine-deep font-display text-lg text-citrus">
                  {member.name.split(' ').filter((w) => !w.endsWith('.')).slice(-2).map((w) => w[0]).join('')}
                </span>
                <h3 className="mt-6 font-display text-xl font-medium leading-tight">{member.name}</h3>
                <p className="mt-1 text-sm font-semibold text-pine dark:text-citrus">{member.role}</p>
                <p className="mt-0.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-soft">
                  {member.credentials}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-ink-soft">{member.description}</p>
              </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============================== STATS BAND ============================== */}
      <section className="relative overflow-hidden bg-pine text-cream">
        <div className="dotgrid pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="wrap relative py-16 sm:py-20">
          <div className="grid gap-10 md:grid-cols-[1fr_1.2fr] md:items-center">
            <Reveal>
              <p className="eyebrow text-cream/70">Why choose Benbol</p>
              <h2 className="mt-4 max-w-md font-display text-4xl font-medium leading-[1.05] tracking-[-0.02em] sm:text-5xl">
                Why choose <em className="italic text-citrus">Benbol Pharmacy?</em>
              </h2>
              <div className="mt-8 flex flex-wrap gap-3">
                <button onClick={() => onNavigate?.('appointment')} className="btn-light">
                  Book a consultation
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button onClick={() => onNavigate?.('contact')} className="btn-outline-light">
                  Visit us
                </button>
              </div>
            </Reveal>
            <dl className="grid grid-cols-3 gap-6">
              {stats.map((stat, i) => (
                <Reveal key={stat.label} delay={0.1 + i * 0.1} className="border-t border-cream/15 pt-6">
                  <dd className="font-display text-4xl font-medium text-cream sm:text-5xl">{stat.value}</dd>
                  <dt className="mt-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-cream/65">
                    {stat.label}
                  </dt>
                </Reveal>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </div>
  );
}
