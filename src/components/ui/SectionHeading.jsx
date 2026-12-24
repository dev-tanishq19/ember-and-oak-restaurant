import Reveal from './Reveal.jsx';

/**
 * Editorial section heading: small gold eyebrow label, large serif title,
 * and a short hairline rule. Optionally accepts a subtitle.
 */
export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  tone = 'dark', // 'dark' (on charcoal) or 'light' (on cream)
}) {
  const isCentered = align === 'center';
  const titleColor = tone === 'light' ? 'text-ink' : 'text-cream';
  const eyebrowColor = tone === 'light' ? 'text-gold-dark' : 'text-gold';
  const subtitleColor = tone === 'light' ? 'text-muted' : 'text-cream/60';

  return (
    <Reveal
      className={`max-w-2xl ${isCentered ? 'mx-auto text-center' : ''}`}
    >
      <p
        className={`text-[11px] font-medium uppercase tracking-editorial ${eyebrowColor}`}
      >
        {eyebrow}
      </p>
      <h2
        className={`mt-4 font-serif text-4xl leading-[1.1] font-medium sm:text-5xl ${titleColor}`}
      >
        {title}
      </h2>
      <div
        className={`mt-6 h-px w-16 bg-gold ${isCentered ? 'mx-auto' : ''}`}
      />
      {subtitle && (
        <p
          className={`mt-6 text-base leading-relaxed sm:text-lg ${subtitleColor}`}
        >
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
