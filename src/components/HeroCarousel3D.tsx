import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { EASE } from './Reveal';

export interface CarouselImage {
  url: string;
  alt: string;
}

interface HeroCarousel3DProps {
  images: CarouselImage[];
  intervalMs?: number;
}

/** Auto-rotating 3D ring of photos with pointer tilt and manual controls. */
export default function HeroCarousel3D({ images, intervalMs = 4800 }: HeroCarousel3DProps) {
  const count = images.length;
  const step = 360 / count;
  const reduce = useReducedMotion();

  const [turn, setTurn] = useState(0);
  const [paused, setPaused] = useState(false);
  const active = ((turn % count) + count) % count;

  useEffect(() => {
    if (reduce || paused) return;
    const id = setInterval(() => setTurn((t) => t + 1), intervalMs);
    return () => clearInterval(id);
  }, [reduce, paused, intervalMs]);

  // Pointer parallax tilt
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotateX = useSpring(py, { stiffness: 120, damping: 18, mass: 0.6 });
  const rotateY = useSpring(px, { stiffness: 120, damping: 18, mass: 0.6 });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduce) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    px.set(nx * 26);
    py.set(-ny * 16);
  };
  const handleLeave = () => {
    px.set(0);
    py.set(0);
  };

  if (reduce) {
    return (
      <div className="relative flex flex-col items-center">
        <figure className="relative aspect-[4/5] w-[290px] overflow-hidden rounded-[1.75rem] border border-cream/15 bg-pine shadow-lift sm:w-[380px]">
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
          <div className="absolute inset-0 bg-gradient-to-t from-pine-deep/85 via-transparent to-transparent" />
        </figure>
        <div className="mt-5 flex items-center gap-2">
          {images.map((image, i) => (
            <button
              key={image.url}
              type="button"
              onClick={() => setTurn((t) => t + 1)}
              className={`h-2 rounded-full transition-all ${i === active ? 'w-7 bg-citrus' : 'w-2 bg-cream/40'}`}
              aria-label={`Show photo ${i + 1}`}
            />
          ))}
        </div>
      </div>
    );
  }

  const goTo = (i: number) => setTurn((t) => t + ((((i - ((t % count) + count) % count) % count) + count) % count));
  const prev = () => setTurn((t) => t - 1);

  return (
    <div
      className="relative flex flex-col items-center"
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Halo behind the ring */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-0 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 sm:h-[520px] sm:w-[520px]" aria-hidden="true">
        <div className="animate-spin-slow h-full w-full rounded-full bg-[conic-gradient(from_0deg,transparent_0deg,rgba(223,160,69,0.28)_90deg,transparent_180deg,rgba(157,180,157,0.22)_270deg,transparent_360deg)] blur-2xl" />
        <div className="absolute inset-10 rounded-full border border-cream/10" />
        <div className="absolute inset-0 rounded-full border border-dashed border-cream/10" />
      </div>

      {/* 3D stage */}
      <div className="relative flex items-center justify-center" style={{ perspective: 1500 }}>
        <motion.div
          className="relative h-[300px] w-[240px] sm:h-[400px] sm:w-[320px]"
          style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        >
          <motion.div
            className="stage3d absolute inset-0"
            style={{ transformStyle: 'preserve-3d' }}
            animate={{ rotateY: -turn * step }}
            transition={reduce ? { duration: 0 } : { duration: 1.15, ease: EASE }}
          >
            {images.map((image, i) => {
              const dist = Math.min((i - active + count) % count, (active - i + count) % count);
              const shade = dist === 0 ? 0 : dist === 1 ? 0.28 : 0.55;
              return (
                <figure
                  key={image.url}
                  className="face3d absolute inset-0 overflow-hidden rounded-[1.75rem] border border-cream/15 bg-pine shadow-lift"
                  style={{ transform: `rotateY(${i * step}deg) translateZ(var(--radius))` }}
                >
                  <img
                    src={image.url}
                    alt={image.alt}
                    draggable={false}
                    loading={i === 0 ? 'eager' : 'lazy'}
                    className="h-full w-full select-none object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-pine-deep/85 via-pine-deep/5 to-transparent" />
                  <div
                    className="absolute inset-0 bg-pine-deep transition-opacity duration-700"
                    style={{ opacity: shade }}
                    aria-hidden="true"
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 flex items-center justify-between p-5 text-[11px] font-semibold uppercase tracking-[0.22em] text-cream/80">
                    <span>0{i + 1} / 0{count}</span>
                  </figcaption>
                </figure>
              );
            })}
          </motion.div>
        </motion.div>
      </div>

      {/* Floor shadow */}
      <div className="pointer-events-none -mt-2 h-6 w-52 rounded-[100%] bg-black/45 blur-xl sm:w-72" aria-hidden="true" />

      {/* Controls */}
      <div className="mt-5 flex items-center gap-4">
        <button
          type="button"
          onClick={prev}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 text-cream transition-colors hover:border-citrus hover:text-citrus"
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
                i === active ? 'w-7 bg-citrus' : 'w-1.5 bg-cream/40 hover:bg-cream/70'
              }`}
              aria-label={`Show photo ${i + 1}`}
              aria-current={i === active ? 'true' : undefined}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => setTurn((t) => t + 1)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 text-cream transition-colors hover:border-citrus hover:text-citrus"
          aria-label="Next photo"
        >
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
