import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { aboutData, isPlaceholderText, showIfRealOrDev } from '../../data/aboutData';

export function AboutTestimonials() {
  const visibleItems = aboutData.testimonials.items.filter((item) => {
    const hasPlaceholder =
      isPlaceholderText(item.quote) || isPlaceholderText(item.author);
    return showIfRealOrDev(hasPlaceholder);
  });

  const [index, setIndex] = useState(0);

  if (visibleItems.length === 0) {
    return null;
  }

  const safeIndex = index % visibleItems.length;
  const active = visibleItems[safeIndex];

  const prev = () =>
    setIndex((current) => (current - 1 + visibleItems.length) % visibleItems.length);
  const next = () =>
    setIndex((current) => (current + 1) % visibleItems.length);

  return (
    <section className="bg-cream py-20 text-ink md:py-28">
      <div className="mx-auto max-w-4xl px-6 text-center lg:px-10">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-maroon">
          {aboutData.testimonials.eyebrow}
        </p>
        <h2 className="mt-4 font-serif text-3xl text-ink sm:text-5xl">
          {aboutData.testimonials.heading}
        </h2>

        <div className="mt-12 rounded-2xl border border-maroon/15 bg-white p-8 shadow-md md:p-12">
          <div className="flex min-h-[140px] items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
              >
                <blockquote className="font-serif text-xl leading-relaxed text-ink sm:text-2xl">
                  {active.quote}
                </blockquote>
                <p className="mt-6 text-sm font-semibold uppercase tracking-[0.16em] text-maroon">
                  {active.author}
                </p>
                {active.role && (
                  <p className="mt-1 text-sm text-ink/75">{active.role}</p>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {visibleItems.length > 1 && (
            <div className="mt-8 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous testimonial"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-maroon/30 text-ink transition-colors hover:bg-maroon hover:text-cream"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <div className="flex items-center gap-2">
                {visibleItems.map((item, dotIndex) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setIndex(dotIndex)}
                    aria-label={`View testimonial ${dotIndex + 1}`}
                    className={`h-2.5 rounded-full transition-all ${
                      dotIndex === safeIndex
                        ? 'w-6 bg-maroon'
                        : 'w-2.5 bg-maroon/25 hover:bg-maroon/50'
                    }`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={next}
                aria-label="Next testimonial"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-maroon/30 text-ink transition-colors hover:bg-maroon hover:text-cream"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
