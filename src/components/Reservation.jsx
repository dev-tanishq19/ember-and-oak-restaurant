import { useState } from 'react';
import Reveal from './ui/Reveal.jsx';
import SectionHeading from './ui/SectionHeading.jsx';

const initialForm = {
  name: '',
  email: '',
  phone: '',
  date: '',
  time: '19:00',
  guests: '2',
  occasion: '',
  notes: '',
};

const timeSlots = ['17:30', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30'];

export default function Reservation() {
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Front-end only: this would POST to a reservations API in production.
    setSubmitted(true);
  };

  const inputClass =
    'w-full border border-charcoal-line bg-charcoal-soft/60 px-4 py-3.5 text-sm text-cream placeholder-cream/35 transition-colors duration-300 focus:border-gold focus:outline-none';

  return (
    <section id="reservations" className="bg-cream py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-16 px-6 sm:px-8 lg:grid-cols-2 lg:gap-24 lg:px-12">
        {/* Left: info */}
        <div>
          <SectionHeading
            eyebrow="Reservations"
            title="Reserve Your Evening"
            tone="light"
          />
          <Reveal delay={100}>
            <p className="mt-8 text-base leading-relaxed text-muted sm:text-lg">
              We accept reservations up to one month in advance. For parties of
              eight or more, private dining enquiries, or the chef&rsquo;s
              counter, please call us directly.
            </p>

            <div className="mt-12 space-y-8">
              <div className="border-t border-cream-soft pt-8">
                <p className="text-[11px] font-medium uppercase tracking-editorial text-gold-dark">
                  Dinner Service
                </p>
                <p className="mt-3 font-serif text-2xl text-ink">
                  Tuesday &ndash; Sunday
                </p>
                <p className="mt-1 text-sm text-muted">
                  First seating 5:30pm &middot; Last seating 9:30pm
                </p>
              </div>

              <div className="border-t border-cream-soft pt-8">
                <p className="text-[11px] font-medium uppercase tracking-editorial text-gold-dark">
                  Telephone
                </p>
                <a
                  href="tel:+12125550134"
                  className="mt-3 block font-serif text-2xl text-ink transition-colors hover:text-gold-dark"
                >
                  +1 (212) 555-0134
                </a>
                <p className="mt-1 text-sm text-muted">
                  Daily from 11am &ndash; 6pm
                </p>
              </div>

              <div className="border-t border-cream-soft pt-8">
                <p className="text-[11px] font-medium uppercase tracking-editorial text-gold-dark">
                  Dress Code
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Smart casual. We kindly ask that guests arrive no more than
                  fifteen minutes after their reserved time.
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Right: form */}
        <Reveal delay={150}>
          {submitted ? (
            <div className="flex h-full min-h-[420px] flex-col items-center justify-center border border-gold/40 bg-charcoal p-12 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full border border-gold">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-gold" aria-hidden="true">
                  <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h3 className="mt-8 font-serif text-3xl text-cream">
                Request Received
              </h3>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-cream/60">
                Thank you, {form.name.split(' ')[0] || 'guest'}. Our
                ma&icirc;tre d&rsquo;h&ocirc;tel will confirm your table for {form.guests}{' '}
                {Number(form.guests) === 1 ? 'guest' : 'guests'} on{' '}
                {form.date ? new Date(form.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) : 'your chosen date'} at{' '}
                {form.time}. A confirmation email will follow shortly.
              </p>
              <button
                type="button"
                onClick={() => {
                  setForm(initialForm);
                  setSubmitted(false);
                }}
                className="mt-10 border border-gold/60 px-8 py-3 text-[11px] font-medium uppercase tracking-[0.18em] text-gold transition-colors hover:bg-gold hover:text-charcoal"
              >
                Make Another Request
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="border border-charcoal-line bg-charcoal p-8 sm:p-10"
            >
              <p className="font-serif text-2xl font-medium text-cream">
                Request a Table
              </p>
              <p className="mt-2 text-sm text-cream/50">
                Fields marked * are required.
              </p>

              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="name" className="mb-2 block text-[11px] font-medium uppercase tracking-[0.16em] text-cream/60">
                    Full Name *
                  </label>
                  <input id="name" name="name" type="text" required value={form.name} onChange={handleChange} placeholder="Jane Whitmore" className={inputClass} />
                </div>

                <div>
                  <label htmlFor="email" className="mb-2 block text-[11px] font-medium uppercase tracking-[0.16em] text-cream/60">
                    Email *
                  </label>
                  <input id="email" name="email" type="email" required value={form.email} onChange={handleChange} placeholder="jane@email.com" className={inputClass} />
                </div>

                <div>
                  <label htmlFor="phone" className="mb-2 block text-[11px] font-medium uppercase tracking-[0.16em] text-cream/60">
                    Phone
                  </label>
                  <input id="phone" name="phone" type="tel" value={form.phone} onChange={handleChange} placeholder="+1 (555) 000-0000" className={inputClass} />
                </div>

                <div>
                  <label htmlFor="date" className="mb-2 block text-[11px] font-medium uppercase tracking-[0.16em] text-cream/60">
                    Date *
                  </label>
                  <input id="date" name="date" type="date" required value={form.date} onChange={handleChange} className={inputClass} />
                </div>

                <div>
                  <label htmlFor="time" className="mb-2 block text-[11px] font-medium uppercase tracking-[0.16em] text-cream/60">
                    Time *
                  </label>
                  <select id="time" name="time" required value={form.time} onChange={handleChange} className={inputClass}>
                    {timeSlots.map((slot) => (
                      <option key={slot} value={slot}>{slot}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="guests" className="mb-2 block text-[11px] font-medium uppercase tracking-[0.16em] text-cream/60">
                    Guests *
                  </label>
                  <select id="guests" name="guests" required value={form.guests} onChange={handleChange} className={inputClass}>
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                      <option key={n} value={n}>{n} {n === 1 ? 'guest' : 'guests'}</option>
                    ))}
                    <option value="9+">9+ (Private Dining)</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="occasion" className="mb-2 block text-[11px] font-medium uppercase tracking-[0.16em] text-cream/60">
                    Occasion
                  </label>
                  <select id="occasion" name="occasion" value={form.occasion} onChange={handleChange} className={inputClass}>
                    <option value="">None</option>
                    <option value="birthday">Birthday</option>
                    <option value="anniversary">Anniversary</option>
                    <option value="business">Business Dinner</option>
                    <option value="engagement">Engagement</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="notes" className="mb-2 block text-[11px] font-medium uppercase tracking-[0.16em] text-cream/60">
                    Special Requests
                  </label>
                  <textarea id="notes" name="notes" rows={4} value={form.notes} onChange={handleChange} placeholder="Dietary requirements, seating preferences, allergies..." className={inputClass} />
                </div>
              </div>

              <button
                type="submit"
                className="mt-8 w-full border border-gold bg-gold px-8 py-4 text-[12px] font-semibold uppercase tracking-[0.2em] text-charcoal transition-colors duration-300 hover:bg-transparent hover:text-gold"
              >
                Submit Request
              </button>

              <p className="mt-4 text-center text-xs leading-relaxed text-cream/40">
                This is a demo enquiry form. Submissions are not sent to a
                server and no data leaves your browser.
              </p>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
