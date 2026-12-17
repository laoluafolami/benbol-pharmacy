import {
  Pill, Stethoscope, Heart, Users, Accessibility, Sparkles, ArrowRight, Phone, Clock, Shield,
  Syringe, TestTube, Activity, Thermometer, Baby, Briefcase, ArrowUpRight, Quote,
} from 'lucide-react';
import { useEffect } from 'react';
import { motion, type Variants } from 'framer-motion';
import HeroCarousel3D from '../components/HeroCarousel3D';
import Reveal, { EASE } from '../components/Reveal';
import { keepDatabaseAlive } from '../lib/keepAlive';

interface HomePageProps {
  onNavigate: (page: string) => void;
}

const heroImages = [
  { url: '/carousel-1.jpg', alt: 'Benbol Pharmacy shelves stocked with genuine medications', title: 'The dispensary' },
  { url: '/carousel-2.jpg', alt: 'Syringe and vials ready for immunisation services', title: 'Vaccines & immunisation' },
  { url: '/carousel-3.jpg', alt: 'Smiling Benbol pharmacist in a white coat', title: 'Meet your pharmacist' },
  { url: '/carousel-4.jpg', alt: 'Prescription pills spilling from a bottle', title: 'Prescriptions, filled with care' },
  { url: '/carousel-5.jpg', alt: 'Colourful capsules and tablets', title: 'Genuine medicines only' },
  { url: '/carousel-6.jpg', alt: 'White capsules resting on a fresh green leaf', title: 'Wellness, rooted in nature' },
  { url: '/carousel-7.jpg', alt: 'Neat rows of pink tablets in a metallic blister tray', title: 'Sealed for your safety' },
  { url: '/carousel-8.jpg', alt: 'Healthcare professional in a white coat checking notes on a tablet', title: 'Advice you can trust' },
  { url: '/carousel-9.jpg', alt: 'Clinician discussing care with an older patient across a desk', title: 'Caring for every generation' },
  { url: '/carousel-10.jpg', alt: 'Healthcare team in white coats reviewing a chart together', title: 'A team behind every prescription' },
];

const services = [
  {
    icon: Pill,
    title: 'Prescription Medications',
    description: 'Fast and accurate prescription filling with expert consultation.',
    image: '/prescription-medications.jpg',
  },
  {
    icon: Heart,
    title: 'OTC Products',
    description: 'Wide range of over-the-counter medications and health products.',
    image: 'https://images.pexels.com/photos/4386466/pexels-photo-4386466.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    icon: Sparkles,
    title: 'Vitamins & Supplements',
    description: 'Quality vitamins and nutritional supplements for your wellness.',
    image: 'https://images.pexels.com/photos/3683098/pexels-photo-3683098.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    icon: Accessibility,
    title: 'Walking Aids',
    description: 'Mobility equipment and walking aids for enhanced independence.',
    image: '/walking-aids.jpg',
  },
  {
    icon: Stethoscope,
    title: 'Pharmaceutical Counselling',
    description: 'Professional guidance on medication usage and health concerns.',
    image: '/pharmaceutical-counselling.jpg',
  },
  {
    icon: Sparkles,
    title: 'Skin Care',
    description: 'Premium skincare products and expert advice for healthy skin.',
    image: '/skin-care-products.jpg',
  },
  {
    icon: Syringe,
    title: 'Immunization Services',
    description: 'Flu shots, travel vaccines, and routine immunizations.',
    image: '/immunization-services.jpg',
  },
  {
    icon: TestTube,
    title: 'Health Screenings',
    description: 'Blood pressure, glucose monitoring, and cholesterol testing.',
    image: 'https://images.pexels.com/photos/4226769/pexels-photo-4226769.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    icon: Activity,
    title: 'Chronic Disease Management',
    description: 'Support for diabetes, hypertension, and other chronic conditions.',
    image: 'https://images.pexels.com/photos/7659564/pexels-photo-7659564.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    icon: Thermometer,
    title: 'Medical Equipment',
    description: 'Blood pressure monitors, thermometers, and diagnostic tools.',
    image: 'https://images.pexels.com/photos/3825527/pexels-photo-3825527.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    icon: Baby,
    title: 'Mother & Baby Care',
    description: 'Prenatal vitamins, baby products, and maternal health support.',
    image: 'https://images.pexels.com/photos/3845456/pexels-photo-3845456.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    icon: Briefcase,
    title: 'Corporate Wellness',
    description: 'Health programs and pharmaceutical services for businesses.',
    image: 'https://images.pexels.com/photos/5327921/pexels-photo-5327921.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
];

const trustPoints = [
  { icon: Shield, title: 'Licensed & Certified', text: 'Fully licensed pharmacy with certified pharmacists' },
  { icon: Clock, title: 'Opening Hours', text: 'Monday to Saturday, 8:00 AM – 8:00 PM' },
  { icon: Users, title: 'Expert Care', text: 'Experienced pharmacists dedicated to your health' },
];

const carePoints = [
  { icon: Shield, title: 'Licensed Professionals', text: 'All our pharmacists are fully licensed and certified' },
  { icon: Heart, title: 'Patient-Centered Approach', text: 'Your health and wellbeing are our top priorities' },
  { icon: Users, title: 'Community Focused', text: 'Proud to serve our local community with dedication' },
];

const testimonials = [
  {
    name: 'Sarah Johnson',
    text: 'Benbol Pharmacy has been my go-to pharmacy for years. The staff is knowledgeable, friendly, and always willing to answer my questions.',
    rating: 5,
  },
  {
    name: 'Michael Chen',
    text: 'The pharmaceutical counselling service is exceptional. They take time to explain everything clearly and ensure I understand my medications.',
    rating: 5,
  },
  {
    name: 'Grace Okonkwo',
    text: 'Professional service and great selection of products. I especially appreciate their walking aids section for my elderly mother.',
    rating: 5,
  },
];

const heroContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.11, delayChildren: 0.1 } },
};

const heroItem: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};

export default function HomePage({ onNavigate }: HomePageProps) {
  useEffect(() => {
    // Keep database alive on page load
    keepDatabaseAlive();
  }, []);

  return (
    <div>
      {/* ============================== HERO ============================== */}
      <section className="relative overflow-hidden bg-pine-deep text-cream">
        {/* Stage lighting */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute inset-0 bg-[radial-gradient(120%_85%_at_50%_0%,#1d5644_0%,#0b2a20_55%,#061a13_100%)]" />
          <div className="dotgrid absolute inset-0 opacity-25" />
          <div className="hero-grain absolute inset-0 opacity-[0.07] mix-blend-overlay" />
          <motion.div
            className="absolute left-1/2 top-[-24%] h-[560px] w-[900px] -translate-x-1/2 rounded-[100%] bg-[radial-gradient(closest-side,rgba(245,239,226,0.20),rgba(245,239,226,0)_70%)] blur-2xl"
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          />
          <div className="absolute -left-48 top-1/3 h-[500px] w-[500px] rounded-full bg-sage/[0.14] blur-[130px]" />
          <div className="absolute -right-40 top-1/4 h-[500px] w-[500px] rounded-full bg-citrus/[0.12] blur-[130px]" />
          <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black/45 to-transparent" />
        </div>

        <div className="wrap relative flex flex-col items-center pt-8 text-center sm:pt-10">
          <motion.div variants={heroContainer} initial="hidden" animate="show" className="flex flex-col items-center">
            <motion.p
              variants={heroItem}
              className="inline-flex items-center gap-2.5 rounded-full border border-cream/15 bg-cream/[0.06] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-cream/85 backdrop-blur-md"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-citrus opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-citrus" />
              </span>
              Open today · 8:00 am – 8:00 pm
            </motion.p>

            <motion.h1
              variants={heroItem}
              className="mt-4 max-w-5xl font-display text-[2.7rem] font-medium leading-[0.94] tracking-[-0.035em] sm:text-6xl lg:text-[4.5rem]"
            >
              Excellence in
              <br />
              <span className="relative inline-block">
                <em className="italic text-citrus">pharmaceutical care.</em>
                <svg
                  className="absolute -bottom-2 left-0 h-3 w-full text-citrus/70 sm:-bottom-3"
                  viewBox="0 0 400 12"
                  preserveAspectRatio="none"
                  fill="none"
                  aria-hidden="true"
                >
                  <motion.path
                    d="M3 8.5C68 3.5 140 2.5 210 5.5C282 8.5 342 8 397 4"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 1.3, delay: 0.75, ease: EASE }}
                  />
                </svg>
              </span>
            </motion.h1>

            <motion.p variants={heroItem} className="mt-4 max-w-xl text-base leading-relaxed text-cream/75 sm:text-lg">
              Quality medications, expert consultation, and compassionate care — from our counter in Sangotedo
              to your front door.
            </motion.p>

            <motion.div variants={heroItem} className="mt-6 flex flex-col items-center gap-3 sm:flex-row">
              <motion.button
                onClick={() => onNavigate('appointment')}
                className="btn-light !px-7 !py-3.5"
                whileHover={{ y: -3, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
              >
                Book consultation
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </motion.button>
              <motion.button
                onClick={() => onNavigate('refill')}
                className="btn-outline-light !px-7 !py-3.5"
                whileHover={{ y: -3, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
              >
                Refill prescription
              </motion.button>
            </motion.div>

            <motion.dl variants={heroItem} className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[13px] text-cream/70 sm:gap-x-7">
              {[
                { value: '15+', label: 'years experience' },
                { value: '5000+', label: 'happy customers' },
                { value: '24/7', label: 'support available' },
              ].map((stat, i) => (
                <div key={stat.label} className="flex items-center gap-2">
                  {i > 0 && <span className="mr-3 h-1 w-1 rounded-full bg-citrus/70 sm:mr-5" aria-hidden="true" />}
                  <dd className="font-display text-xl font-medium leading-none text-cream">{stat.value}</dd>
                  <dt>{stat.label}</dt>
                </div>
              ))}
            </motion.dl>
          </motion.div>
        </div>

        {/* 3D photo showcase */}
        <motion.div
          className="wrap relative mt-5 pb-6 sm:mt-6 sm:pb-8"
          initial={{ opacity: 0, y: 44, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.15, delay: 0.45, ease: EASE }}
        >
          <HeroCarousel3D images={heroImages} />
        </motion.div>
      </section>

      {/* ============================== TRUST STRIP ============================== */}
      <section className="border-b border-line bg-paper">
        <div className="wrap grid divide-y divide-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {trustPoints.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 0.09} className="flex items-start gap-4 py-7 sm:px-7 sm:first:pl-0 sm:last:pr-0">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-pine/10 text-pine dark:bg-citrus/15 dark:text-citrus">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-lg font-medium">{title}</h3>
                <p className="mt-0.5 text-sm leading-relaxed text-ink-soft">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ============================== SERVICES ============================== */}
      <section className="py-20 sm:py-28">
        <div className="wrap">
          <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow">01 — What we do</p>
              <h2 className="mt-4 max-w-xl font-display text-4xl font-medium leading-[1.05] tracking-[-0.02em] sm:text-5xl">
                Comprehensive care, <em className="italic text-pine dark:text-citrus">under one roof.</em>
              </h2>
            </div>
            <p className="max-w-sm text-base leading-relaxed text-ink-soft">
              Pharmaceutical services tailored to meet your health needs — from the counter to your front door.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.slice(0, 6).map((service, i) => (
              <Reveal key={service.title} delay={(i % 3) * 0.09}>
              <button
                onClick={() => onNavigate('services')}
                className="group flex h-full w-full flex-col overflow-hidden rounded-3xl border border-line bg-paper-2/40 text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-pine/10 text-pine dark:bg-citrus/15 dark:text-citrus">
                      <service.icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-xl font-medium leading-tight">{service.title}</h3>
                  </div>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-soft">{service.description}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition-colors group-hover:text-pine dark:group-hover:text-citrus">
                    Learn more
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </div>
              </button>
              </Reveal>
            ))}
          </div>

          {/* Remaining services as a compact index */}
          <Reveal className="mt-12">
            <p className="eyebrow">Also at the counter</p>
            <div className="mt-6 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
              {services.slice(6).map((service, index) => (
                <button
                  key={service.title}
                  onClick={() => onNavigate('services')}
                  className="group flex items-start gap-4 bg-paper p-5 text-left transition-colors hover:bg-paper-2"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line text-pine transition-colors group-hover:border-citrus group-hover:text-citrus dark:text-citrus">
                    <service.icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="flex items-baseline gap-2">
                      <span className="font-display text-[11px] text-ink-soft">0{index + 7}</span>
                      <span className="font-display text-lg font-medium leading-tight">{service.title}</span>
                    </span>
                    <span className="mt-1 block text-sm leading-relaxed text-ink-soft">{service.description}</span>
                  </span>
                </button>
              ))}
            </div>
          </Reveal>

          <Reveal className="mt-12 flex justify-center">
            <button onClick={() => onNavigate('services')} className="btn-ghost !px-7 !py-3.5">
              View all services
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </Reveal>
        </div>
      </section>

      {/* ============================== CARE PROMISE ============================== */}
      <section className="border-y border-line bg-paper-2/40 py-20 sm:py-28">
        <div className="wrap grid items-center gap-14 lg:grid-cols-2">
          <Reveal x={-24} y={0} className="relative">
            <div className="absolute -left-4 -top-4 h-full w-full rounded-[2rem] border border-line" aria-hidden="true" />
            <img
              src="https://images.pexels.com/photos/5327921/pexels-photo-5327921.jpeg?auto=compress&cs=tinysrgb&w=900"
              alt="Pharmacy interior with shelves"
              loading="lazy"
              className="relative aspect-[4/3] w-full rounded-[2rem] object-cover shadow-lift"
            />
            <div className="absolute -bottom-6 right-6 flex items-center gap-3 rounded-2xl bg-pine-deep px-5 py-4 text-cream shadow-seal">
              <Shield className="h-6 w-6 text-citrus" aria-hidden="true" />
              <div>
                <div className="font-display text-base font-medium leading-tight">Licensed &amp; Certified</div>
                <div className="text-[11px] uppercase tracking-[0.16em] text-cream/60">100% authentic products</div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="eyebrow">02 — Why Benbol</p>
            <h2 className="mt-4 font-display text-4xl font-medium leading-[1.05] tracking-[-0.02em] sm:text-5xl">
              Care that <em className="italic text-pine dark:text-citrus">listens first.</em>
            </h2>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-ink-soft">
              Our experienced team of licensed pharmacists is dedicated to providing you with expert advice,
              personalized service, and comprehensive pharmaceutical care. We take the time to understand your
              unique health needs and ensure you receive the best possible care.
            </p>
            <ul className="mt-8 divide-y divide-line border-y border-line">
              {carePoints.map(({ icon: Icon, title, text }) => (
                <li key={title} className="flex items-start gap-4 py-5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-pine/10 text-pine dark:bg-citrus/15 dark:text-citrus">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-medium leading-tight">{title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink-soft">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* ============================== TESTIMONIALS ============================== */}
      <section className="py-20 sm:py-28">
        <div className="wrap">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="eyebrow justify-center">03 — In their words</p>
            <h2 className="mt-4 font-display text-4xl font-medium leading-[1.05] tracking-[-0.02em] sm:text-5xl">
              What our customers say
            </h2>
            <p className="mt-4 text-base text-ink-soft">Trusted by the community we serve</p>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {testimonials.map((testimonial, i) => (
              <Reveal key={testimonial.name} delay={i * 0.1}>
              <figure className="flex h-full flex-col rounded-3xl border border-line bg-paper-2/40 p-8">
                <Quote className="h-7 w-7 rotate-180 text-citrus" aria-hidden="true" />
                <div className="mt-4 flex gap-1" aria-label={`${testimonial.rating} out of 5 stars`}>
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <svg key={i} className="h-4 w-4 fill-citrus" viewBox="0 0 20 20" aria-hidden="true">
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                    </svg>
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 font-display text-lg leading-snug text-ink">
                  “{testimonial.text}”
                </blockquote>
                <figcaption className="mt-6 border-t border-line pt-4 text-sm font-semibold text-ink">
                  {testimonial.name}
                </figcaption>
              </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============================== CLOSING CTA ============================== */}
      <section className="relative overflow-hidden bg-pine text-cream">
        <div className="dotgrid pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
        <Reveal className="wrap relative py-16 text-center sm:py-24">
          <p className="eyebrow justify-center text-cream/60">Still deciding?</p>
          <h2 className="mx-auto mt-4 max-w-2xl font-display text-4xl font-medium leading-[1.05] tracking-[-0.02em] sm:text-5xl">
            Need help or have questions?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-cream/70 sm:text-lg">
            Our team is here to assist you with all your pharmaceutical needs.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <a href="tel:09167858034" className="btn-light !px-7 !py-3.5">
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call us: 09167858034
            </a>
            <button onClick={() => onNavigate('contact')} className="btn-outline-light !px-7 !py-3.5">
              Contact us
            </button>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
