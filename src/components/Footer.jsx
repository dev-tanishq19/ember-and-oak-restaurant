const footerLinks = [
  { label: 'About', href: '#about' },
  { label: 'Menu', href: '#menu' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Reservations', href: '#reservations' },
  { label: 'Contact', href: '#contact' },
];

const socials = [
  { label: 'Instagram', href: 'https://instagram.com', icon: 'instagram' },
  { label: 'Facebook', href: 'https://facebook.com', icon: 'facebook' },
  { label: 'X', href: 'https://x.com', icon: 'x' },
];

function SocialIcon({ name }) {
  const paths = {
    instagram: (
      <>
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="4.5" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </>
    ),
    facebook: (
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    ),
    x: (
      <path d="M4 4l7.5 9.5L4.5 20h2.2l5.6-5.5L17 20h3.5l-7.8-10L19.5 4h-2.2l-5.2 5.2L8.5 4H4z" />
    ),
  };
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

const CURRENT_YEAR = 2026;

export default function Footer() {
  return (
    <footer className="border-t border-charcoal-line bg-charcoal">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:px-12">
        <div className="flex flex-col items-center gap-10 text-center lg:flex-row lg:justify-between lg:text-left">
          {/* Brand */}
          <div>
            <p className="font-serif text-2xl font-semibold tracking-wide text-cream">
              Ember <span className="text-gold">&amp;</span> Oak
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-cream/50">
              Fine dining shaped by fire, smoke and oak. Est. 2016, New York.
            </p>
          </div>

          {/* Nav */}
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[12px] font-medium uppercase tracking-[0.16em] text-cream/60 transition-colors hover:text-gold"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Socials */}
          <div className="flex items-center gap-4">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-charcoal-line text-cream/60 transition-all duration-300 hover:border-gold hover:text-gold"
              >
                <SocialIcon name={social.icon} />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-charcoal-line pt-8 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-cream/40">
            &copy; {CURRENT_YEAR} Ember &amp; Oak. All rights reserved.
          </p>
          <p className="text-xs text-cream/40">
            Crafted with fire, oak and patience.
          </p>
        </div>
      </div>
    </footer>
  );
}
