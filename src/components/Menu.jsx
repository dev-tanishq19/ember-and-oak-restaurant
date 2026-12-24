import { useMemo, useState } from 'react';
import { menuCategories, menuItems } from '../data/menu.js';
import Reveal from './ui/Reveal.jsx';
import SectionHeading from './ui/SectionHeading.jsx';

function MenuCard({ item }) {
  return (
    <Reveal className="group flex h-full flex-col border border-charcoal-line bg-charcoal-soft/60 p-8 transition-colors duration-500 hover:border-gold/40">
      <div className="flex items-start justify-between gap-4">
        <h3 className="font-serif text-2xl font-medium leading-snug text-cream transition-colors duration-300 group-hover:text-gold-bright">
          {item.name}
        </h3>
        <span className="shrink-0 font-serif text-xl font-medium text-gold">
          {item.price}
        </span>
      </div>

      <div className="mt-3 h-px w-10 bg-gold/40 transition-all duration-500 group-hover:w-16 group-hover:bg-gold" />

      <p className="mt-4 flex-1 text-[15px] leading-relaxed text-cream/60">
        {item.description}
      </p>

      {item.tag && (
        <span className="mt-5 inline-flex w-fit items-center border border-gold/40 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-gold">
          {item.tag}
        </span>
      )}
    </Reveal>
  );
}

export default function Menu() {
  const [active, setActive] = useState('all');

  const filtered = useMemo(
    () =>
      active === 'all'
        ? menuItems
        : menuItems.filter((item) => item.category === active),
    [active]
  );

  return (
    <section id="menu" className="bg-charcoal py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="The Menu"
          title="A Menu Written by the Fire"
          subtitle="Our menu changes with the seasons. Below is a selection from the current tasting of the season \u2014 each plate touched by oak, smoke or ember."
          align="center"
        />

        {/* Category filters */}
        <Reveal className="mt-14">
          <div
            className="flex flex-wrap justify-center gap-2 sm:gap-3"
            role="group"
            aria-label="Filter menu by category"
          >
            {menuCategories.map((cat) => {
              const isActive = active === cat.id;
              const count =
                cat.id === 'all'
                  ? menuItems.length
                  : menuItems.filter((i) => i.category === cat.id).length;
              return (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={isActive}
                  aria-label={`${cat.label} — ${count} items`}
                  onClick={() => setActive(cat.id)}
                  className={`px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.16em] transition-all duration-300 sm:px-6 sm:text-[12px] ${
                    isActive
                      ? 'bg-gold text-charcoal'
                      : 'border border-charcoal-line text-cream/60 hover:border-gold/50 hover:text-cream'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Menu grid */}
        <div
          key={active}
          className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {filtered.map((item) => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>

        <Reveal className="mt-14 text-center">
          <p className="text-sm text-cream/50">
            For full seasonal menus and dietary requirements, please speak with
            our team.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
