import { useEffect, useRef, useState } from 'react';
import { galleryImages } from '../data/gallery.js';
import Reveal from './ui/Reveal.jsx';
import SectionHeading from './ui/SectionHeading.jsx';

function GalleryItem({ image, onOpen }) {
  const spanClass =
    image.span === 'wide'
      ? 'sm:col-span-2'
      : image.span === 'tall'
        ? 'sm:row-span-2'
        : '';

  return (
    <Reveal className={spanClass}>
      <button
        type="button"
        onClick={() => onOpen(image)}
        className="group relative block h-full w-full overflow-hidden text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
      >
        <img
          src={image.src}
          alt={image.alt}
          loading="lazy"
          className="aspect-[4/3] h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-charcoal/0 transition-colors duration-500 group-hover:bg-charcoal/50" />
        <div className="absolute inset-x-0 bottom-0 translate-y-3 p-6 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          <p className="font-serif text-xl italic text-cream">{image.caption}</p>
        </div>
        <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-cream/40 text-cream opacity-0 transition-all duration-500 group-hover:opacity-100">
          +
        </span>
      </button>
    </Reveal>
  );
}

export default function Gallery() {
  const [activeImage, setActiveImage] = useState(null);
  const closeButtonRef = useRef(null);
  const lastFocusedRef = useRef(null);

  const close = () => {
    setActiveImage(null);
    // Restore focus to the element that opened the lightbox
    lastFocusedRef.current?.focus?.();
  };

  const open = (image) => {
    lastFocusedRef.current = document.activeElement;
    setActiveImage(image);
  };

  // Escape to close, scroll lock, and focus management while open
  useEffect(() => {
    if (!activeImage) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const onKey = (e) => {
      if (e.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [activeImage]);

  return (
    <section id="gallery" className="bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="Gallery"
          title="Scenes From the Room"
          subtitle="A glimpse of the fire, the plates and the people who bring them to life."
          align="center"
          tone="light"
        />

        <div className="mt-14 grid auto-rows-[240px] grid-cols-1 gap-4 sm:grid-cols-3">
          {galleryImages.map((image) => (
            <GalleryItem key={image.id} image={image} onOpen={open} />
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {activeImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeImage.caption}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-charcoal/95 p-6 backdrop-blur-sm"
          onClick={close}
        >
          <button
            ref={closeButtonRef}
            type="button"
            aria-label="Close image viewer"
            onClick={close}
            className="absolute right-6 top-6 text-4xl leading-none text-cream/70 transition-colors hover:text-gold"
          >
            &times;
          </button>
          <figure className="max-h-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <img
              src={activeImage.src}
              alt={activeImage.alt}
              className="max-h-[78vh] w-auto object-contain"
            />
            <figcaption className="mt-4 text-center font-serif text-xl italic text-cream">
              {activeImage.caption}
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}
