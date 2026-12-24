import Reveal from './ui/Reveal.jsx';
import SectionHeading from './ui/SectionHeading.jsx';

const pillars = [
  {
    number: '01',
    title: 'The Open Fire',
    text: 'A single oak-fired hearth anchors the kitchen. Nothing arrives on your plate that has not first met flame, smoke or ember.',
  },
  {
    number: '02',
    title: 'Seasonal Produce',
    text: 'We work with a small network of growers who bring us the best of each season \u2014 often harvested the very morning it is served.',
  },
  {
    number: '03',
    title: 'Quiet Hospitality',
    text: 'Warm, considered, never intrusive. Our service is choreographed to make every guest feel like the only guest in the room.',
  },
];

export default function About() {
  return (
    <section id="about" className="bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
          {/* Image column */}
          <Reveal className="relative order-2 lg:order-1">
            <div className="relative">
              <div className="absolute -top-6 -left-6 hidden h-full w-full border border-gold/40 lg:block" />
              <img
                src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1000&q=80"
                alt="Chef preparing a dish over an open fire"
                loading="lazy"
                className="relative aspect-[4/5] w-full object-cover"
              />
              <div className="absolute -bottom-8 -right-4 hidden bg-charcoal px-8 py-6 sm:block">
                <p className="font-serif text-5xl font-medium text-gold">8</p>
                <p className="mt-1 text-[10px] font-medium uppercase tracking-editorial text-cream/70">
                  Years of<br />Craft
                </p>
              </div>
            </div>
          </Reveal>

          {/* Text column */}
          <div className="order-1 lg:order-2">
            <SectionHeading
              eyebrow="Our Story"
              title="A Room Built on Fire and Oak"
              tone="light"
            />
            <Reveal delay={100}>
              <p className="mt-8 text-base leading-relaxed text-muted sm:text-lg">
                Ember &amp; Oak began with a single conviction: that the most
                profound flavours are forged in flame. Our kitchen is built
                around an open hearth where we roast, char and smoke over oak
                and ember, coaxing depth from every ingredient that crosses our
                pass.
              </p>
              <p className="mt-6 text-base leading-relaxed text-muted sm:text-lg">
                The result is a menu that changes with the seasons, guided by
                what our growers deliver and inspired by the quiet drama of the
                fire itself. It is honest, precise and unmistakably alive.
              </p>
            </Reveal>

            <div className="mt-14 space-y-10">
              {pillars.map((pillar, i) => (
                <Reveal key={pillar.number} delay={i * 120}>
                  <div className="group flex gap-6 border-t border-cream-soft pt-8">
                    <span className="font-serif text-2xl font-medium text-gold-dark/60 transition-colors duration-300 group-hover:text-gold-dark">
                      {pillar.number}
                    </span>
                    <div>
                      <h3 className="font-serif text-xl font-medium text-ink">
                        {pillar.title}
                      </h3>
                      <p className="mt-3 text-[15px] leading-relaxed text-muted">
                        {pillar.text}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
