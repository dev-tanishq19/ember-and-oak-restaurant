import Reveal from './ui/Reveal.jsx';
import SectionHeading from './ui/SectionHeading.jsx';

const contactDetails = [
  {
    label: 'Address',
    lines: ['42 Ember Lane', 'Greenwich Village', 'New York, NY 10012'],
  },
  {
    label: 'Email',
    lines: ['reservations@emberandoak.com', 'hello@emberandoak.com'],
  },
  {
    label: 'Telephone',
    lines: ['+1 (212) 555-0134'],
  },
];

const hours = [
  { days: 'Monday', time: 'Closed' },
  { days: 'Tuesday \u2013 Thursday', time: '5:30pm \u2013 11:00pm' },
  { days: 'Friday \u2013 Saturday', time: '5:00pm \u2013 12:00am' },
  { days: 'Sunday', time: '5:00pm \u2013 10:00pm' },
];

export default function Contact() {
  return (
    <section id="contact" className="bg-charcoal py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="Find Us"
          title="Visit Ember & Oak"
          subtitle="In the heart of Greenwich Village, a short walk from Washington Square Park."
          align="center"
        />

        <div className="mt-16 grid gap-12 lg:grid-cols-3">
          {/* Contact details */}
          <div className="space-y-10">
            {contactDetails.map((item) => (
              <Reveal key={item.label}>
                <p className="text-[11px] font-medium uppercase tracking-editorial text-gold">
                  {item.label}
                </p>
                <div className="mt-4 space-y-1">
                  {item.lines.map((line) => (
                    <p key={line} className="text-[15px] leading-relaxed text-cream/75">
                      {line}
                    </p>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>

          {/* Map */}
          <Reveal delay={100} className="lg:col-span-1">
            <div className="relative h-full min-h-[320px] overflow-hidden border border-charcoal-line">
              <iframe
                title="Ember & Oak location map"
                src="https://www.openstreetmap.org/export/embed.html?bbox=-74.0127%2C40.7280%2C-73.9877%2C40.7400&layer=mapnik&marker=40.7340%2C-74.0002"
                className="h-full w-full grayscale invert-[0.88] contrast-[0.9]"
                loading="lazy"
              />
              <div className="pointer-events-none absolute inset-0 border border-gold/20" />
            </div>
          </Reveal>

          {/* Hours */}
          <Reveal delay={200}>
            <p className="text-[11px] font-medium uppercase tracking-editorial text-gold">
              Opening Hours
            </p>
            <ul className="mt-4 divide-y divide-charcoal-line">
              {hours.map((row) => (
                <li key={row.days} className="flex items-baseline justify-between gap-4 py-4">
                  <span className="text-[15px] text-cream/75">{row.days}</span>
                  <span className="shrink-0 text-[15px] text-cream/50">{row.time}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
