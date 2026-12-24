import { useEffect, useRef, useState } from 'react';
import { testimonials } from '../data/testimonials.js';
import SectionHeading from './ui/SectionHeading.jsx';

const ROTATE_MS = 7000;

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function Stars() {
  return (
    <div className="flex gap-1" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="text-gold"
          aria-hidden="true"
        >
          <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const timer = useRef(null);

  const goTo = (i) => {
    setIndex((i + testimonials.length) % testimonials.length);
  };

  // Auto-advance, paused on hover/focus and disabled for reduced motion
  useEffect(() => {
    if (paused || prefersReducedMotion()) return;
    timer.current = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, ROTATE_MS);
    return () => clearInterval(timer.current);
  }, [paused]);

  const pause = () => setPaused(true);
  const resume = () => setPaused(false);

  const current = testimonials[index];

  return (
    <section id="testimonials" className="relative overflow-hidden bg-charcoal-soft py-24 sm:py-32">
      {/* Decorative oversized quote mark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 font-serif text-[26rem] leading-none text-gold/[0.06] select-none"
      >
        &ldquo;
      </div>

      <div className="relative mx-auto max-w-4xl px-6 text-center sm:px-8">
        <SectionHeading eyebrow="Voices" title="In Their Words" align="center" />

        <div
          className="mt-14"
          onMouseEnter={pause}
          onMouseLeave={resume}
          onFocus={pause}
          onBlur={resume}
        >
          <div key={index} className="animate-testimonial" aria-live="polite">
            <Stars />
            <blockquote className="mt-8 font-serif text-2xl leading-relaxed text-cream/90 sm:text-3xl">
              &ldquo;{current.quote}&rdquo;
            </blockquote>
            <div className="mt-10">
              <p className="font-serif text-lg font-medium text-gold-bright">
                {current.name}
              </p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-cream/50">
                {current.title}
              </p>
            </div>
          </div>

          {/* Dots */}
          <div className="mt-12 flex items-center justify-center gap-3">
            {testimonials.map((t, i) => (
              <button
                key={t.id}
                type="button"
                aria-label={`Show testimonial ${i + 1}`}
                aria-current={i === index}
                onClick={() => goTo(i)}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  i === index ? 'w-8 bg-gold' : 'w-1.5 bg-cream/30 hover:bg-cream/60'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
