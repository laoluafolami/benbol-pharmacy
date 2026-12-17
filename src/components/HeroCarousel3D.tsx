import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { EASE } from './Reveal';

export interface CarouselImage {
  url: string;
  alt: string;
  title: string;
}

interface HeroCarousel3DProps {
  images: CarouselImage[];
  intervalMs?: number;
}

interface StageMetrics {
  cardW: number;
  step: number;
  depth: number;
  tilt: number;
  /** How many cards on each side of the active one stay visible. */
  layers: 1 | 2;
}

function measure(): StageMetrics {
  const w = typeof window === 'undefined' ? 1280 : window.innerWidth;
  if (w < 640) return { cardW: 250, step: 140, depth: 130, tilt: 32, layers: 1 };
  if (w < 1024) return { cardW: 320, step: 170, depth: 150, tilt: 30, layers: 1 };
  return { cardW: 340, step: 200, depth: 165, tilt: 30, layers: 2 };
}

/** 3D coverflow orbit of photos: the active card faces you, neighbours fall back along an arc. */
export default function HeroCarousel3D({ images, intervalMs = 4800 }: HeroCarousel3DProps) {
  const count = images.length;
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [metrics, setMetrics] = useState<StageMetrics>(measure);

  useEffect(() => {
    const onResize = () => setMetrics(measure());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    if (reduce || paused) return;
    const id = setInterval(() => setActive((a) => (a + 1) % count), intervalMs);
    return () => clearInterval(id);
  }, [reduce, paused, intervalMs, count]);

  const goTo = useCallback((i: number) => setActive(((i % count) + count) % count), [count]);
  const prev = () => goTo(active - 1);
  const next = () => goTo(active + 1);

  // Pointer parallax — the whole stage leans toward the cursor.
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotateY = useSpring(px, { stiffness: 100, damping: 18, mass: 0.7 });
  const rotateX = useSpring(py, { stiffness: 100, damping: 18, mass: 0.7 });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduce) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    px.set(nx * 14);
    py.set(-ny * 8);
  };
  const handleLeave = () => {
    px.set(0);
    py.set(0);
    setPaused(false);
  };

  const controls = (
    <div className="mt-4 flex items-center gap-4">
      <button
        type="button"
        onClick={prev}
        className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 bg-cream/[0.05] text-cream backdrop-blur transition-colors hover:border-citrus hover:text-citrus"
        aria-label="Previous photo"
      >
        <ChevronLeft className="h-5 w-5" aria-hidden="true" />
      </button>
      <div className="flex items-center gap-1.5">
        {images.map((image, i) => (
          <button
            key={image.url}
            type="button"
            onClick={() => goTo(i)}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === active ? 'w-8 bg-citrus' : 'w-1.5 bg-cream/35 hover:bg-cream/70'
            }`}
            aria-label={`Show photo ${i + 1}`}
            aria-current={i === active ? 'true' : undefined}
          />
        ))}
      </div>
      <button
        type="button"
        onClick={next}
        className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 bg-cream/[0.05] text-cream backdrop-blur transition-colors hover:border-citrus hover:text-citrus"
        aria-label="Next photo"
      >
        <ChevronRight className="h-5 w-5" aria-hidden="true" />
      </button>
    </div>
  );

  if (reduce) {
    return (
      <div className="flex flex-col items-center">
        <figure className="relative aspect-[4/3] w-[min(86vw,500px)] overflow-hidden rounded-[1.5rem] border border-cream/15 bg-pine shadow-lift">
          {images.map((image, i) => (
            <img
              key={image.url}
              src={image.url}
              alt={image.alt}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
                i === active ? 'opacity-100' : 'opacity-0'
              }`}
            />
          ))}
          <div className="absolute inset-0 bg-gradient-to-t from-pine-deep/80 via-transparent to-transparent" />
          <figcaption className="absolute inset-x-0 bottom-0 p-5 text-left text-sm font-medium text-cream">
            {images[active].title}
          </figcaption>
        </figure>
        {controls}
      </div>
    );
  }

  const { cardW, step, depth, tilt, layers } = metrics;
  const cardH = Math.round(cardW * 0.72);
  const half = Math.floor(count / 2);

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Life at Benbol Pharmacy"
      className="flex flex-col items-center"
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      onMouseEnter={() => setPaused(true)}
    >
      {/* Ambient light pool behind the orbit */}
      <div className="pointer-events-none relative h-0 w-full" aria-hidden="true">
        <div className="absolute left-1/2 top-1/2 h-[380px] w-[760px] max-w-[120vw] -translate-x-1/2 -translate-y-1/2 rounded-[100%] bg-[radial-gradient(closest-side,rgba(223,160,69,0.26),rgba(157,180,157,0.10)_55%,transparent)] blur-2xl" />
        <div className="absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cream/[0.07] sm:h-[420px] sm:w-[420px]" />
      </div>

      {/* 3D stage */}
      <div
        className="scene3d relative flex w-full items-center justify-center"
        style={{ height: cardH + 24 }}
      >
        <motion.div
          className="relative flex h-full w-full items-center justify-center"
          style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        >
          {images.map((image, i) => {
            // Signed shortest distance around the ring: -2..2 for five photos
            const d = ((i - active + count + half) % count) - half;
            const abs = Math.abs(d);
            const isActive = d === 0;
            const hidden = abs > layers;
            return (
              <motion.figure
                key={image.url}
                onClick={() => goTo(i)}
                className="showcase-card absolute left-1/2 top-1/2 cursor-pointer overflow-hidden rounded-[1.5rem] border border-cream/15 bg-pine shadow-[0_40px_80px_-32px_rgba(0,0,0,0.75)]"
                style={{
                  width: cardW,
                  height: cardH,
                  marginLeft: -cardW / 2,
                  marginTop: -cardH / 2,
                  zIndex: 20 - abs,
                  pointerEvents: hidden ? 'none' : 'auto',
                }}
                animate={{
                  x: d * step,
                  z: -abs * depth,
                  rotateY: d * tilt,
                  opacity: hidden ? 0 : isActive ? 1 : abs === 1 ? 0.92 : 0.55,
                }}
                transition={{ duration: 0.95, ease: EASE }}
                aria-hidden={!isActive}
                aria-label={isActive ? undefined : `Show photo: ${image.title}`}
              >
                <img
                  src={image.url}
                  alt={isActive ? image.alt : ''}
                  draggable={false}
                  loading={i < 3 ? 'eager' : 'lazy'}
                  className="h-full w-full select-none object-cover"
                />
                {/* Reading scrim + caption */}
                <div className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-[#03110c] via-[#03110c]/70 via-40% to-transparent" />
                <div
                  className="absolute inset-0 bg-pine-deep transition-opacity duration-700"
                  style={{ opacity: isActive ? 0 : abs === 1 ? 0.34 : 0.62 }}
                  aria-hidden="true"
                />
                <figcaption
                  className={`absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-left transition-opacity duration-500 sm:p-6 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  <span>
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.24em] text-citrus drop-shadow-[0_1px_6px_rgba(0,0,0,0.7)]">
                      {String(i + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
                    </span>
                    <span className="mt-1 block font-display text-xl font-medium text-cream drop-shadow-[0_2px_12px_rgba(0,0,0,0.65)] sm:text-2xl">
                      {image.title}
                    </span>
                  </span>
                </figcaption>
                {/* Glass highlight edge on the active card */}
                <div
                  className="pointer-events-none absolute inset-0 rounded-[1.5rem] ring-1 ring-inset ring-cream/10"
                  aria-hidden="true"
                />
              </motion.figure>
            );
          })}
        </motion.div>
      </div>

      {/* Floor light + shadow */}
      <div className="pointer-events-none -mt-4 flex flex-col items-center" aria-hidden="true">
        <div className="h-9 w-[min(74vw,460px)] rounded-[100%] bg-black/60 blur-2xl" />
        <div className="-mt-6 h-3.5 w-[min(50vw,300px)] rounded-[100%] bg-citrus/30 blur-xl" />
      </div>

      {controls}
    </div>
  );
}
