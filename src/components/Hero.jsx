import { useEffect, useRef } from 'react';

export default function Hero() {
  const ref = useRef(null);

  // Subtle parallax on the hero background
  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const onScroll = () => {
      const y = window.scrollY;
      if (y < window.innerHeight) {
        node.style.transform = `translateY(${y * 0.3}px)`;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section id="home" className="relative flex h-screen min-h-[640px] items-center justify-center overflow-hidden">
      {/* Background image with parallax */}
      <div
        ref={ref}
        className="absolute inset-0 scale-110"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=2000&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      {/* Dark cinematic overlay */}
      <div className="absolute inset-0 bg-charcoal/70" />
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal/60 via-transparent to-charcoal" />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <p className="animate-fade-in text-[11px] font-medium uppercase tracking-editorial text-gold sm:text-xs">
          Fine Dining &middot; Est. 2016
        </p>
        <h1 className="mt-6 font-serif text-5xl font-medium leading-[1.05] text-cream sm:text-7xl lg:text-8xl">
          Where Fire Meets
          <span className="block italic text-gold-bright">Elegance</span>
        </h1>
        <p className="mx-auto mt-8 max-w-xl text-base leading-relaxed text-cream/80 sm:text-lg">
          A dining room shaped by smoke, oak and ember &mdash; where every plate
          is a conversation between the oldest cooking method on earth and the
          finest seasonal produce.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="#reservations"
            className="inline-block w-full border border-gold bg-gold px-10 py-4 text-[12px] font-semibold uppercase tracking-[0.2em] text-charcoal transition-all duration-300 hover:bg-transparent hover:text-gold sm:w-auto"
          >
            Reserve a Table
          </a>
          <a
            href="#menu"
            className="inline-block w-full border border-cream/30 px-10 py-4 text-[12px] font-semibold uppercase tracking-[0.2em] text-cream transition-all duration-300 hover:border-cream hover:bg-cream hover:text-charcoal sm:w-auto"
          >
            Explore the Menu
          </a>
        </div>
      </div>

      {/* Scroll cue */}
      <a
        href="#about"
        aria-label="Scroll to about section"
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <div className="flex h-14 w-8 items-start justify-center rounded-full border border-cream/30 p-2">
          <span className="h-3 w-px animate-scroll-cue bg-gold" />
        </div>
      </a>
    </section>
  );
}
