import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { aboutData } from '../../data/aboutData';

export function AboutServiceAccordion() {
  const { label, headingMain, headingAccent, ctaLabel, ctaHref, items } =
    aboutData.serviceAccordion;
  const reduced = Boolean(useReducedMotion());
  const [openIndex, setOpenIndex] = useState<number>(0);

  const mainWords = headingMain.split(' ');
  const accentWords = headingAccent.split(' ');

  return (
    <section
      data-no-replay
      style={{ background: '#FDF4F2', color: '#2B1F22' }}
      className="py-20 md:py-24"
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-12 lg:gap-14 lg:px-10">
        {/* Left: label + heading */}
        <div className="lg:col-span-5">
          <motion.span
            initial={reduced ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.05 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="inline-flex items-center rounded-full border border-[#6B2A33]/25 bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#6B2A33]"
          >
            {label}
          </motion.span>

          <h2
            aria-label={`${headingMain} ${headingAccent}`}
            className="mt-5 font-serif text-3xl leading-[1.18] text-[#2B1F22] sm:text-5xl"
          >
            <span aria-hidden="true">
              {mainWords.map((word, idx) => (
                <motion.span
                  key={`m-${word}-${idx}`}
                  className="mr-[0.26em] inline-block"
                  initial={reduced ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.05 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.05,
                    ease: 'easeOut',
                  }}
                >
                  {word}
                </motion.span>
              ))}
              {accentWords.map((word, idx) => (
                <motion.span
                  key={`a-${word}-${idx}`}
                  className="mr-[0.26em] inline-block text-[#9E525C]"
                  initial={reduced ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.05 }}
                  transition={{
                    duration: 0.45,
                    delay: (mainWords.length + idx) * 0.05,
                    ease: 'easeOut',
                  }}
                >
                  {word}
                </motion.span>
              ))}
            </span>
          </h2>
        </div>

        {/* Right: accordion rows + full-width maroon button */}
        <div className="lg:col-span-7">
          <div className="space-y-3">
            {items.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `svc-acc-panel-${item.id}`;
              const btnId = `svc-acc-btn-${item.id}`;

              return (
                <motion.div
                  key={item.id}
                  initial={reduced ? false : { opacity: 0, x: 32 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: false, amount: 0.05 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.07,
                    ease: 'easeOut',
                  }}
                  className="overflow-hidden rounded-2xl border border-[#6B2A33]/12 bg-white shadow-sm"
                >
                  <button
                    id={btnId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-[#FDF4F2]/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6B2A33]"
                  >
                    <span className="font-serif text-xl text-[#2B1F22] sm:text-2xl">
                      {item.title}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.25, ease: 'easeOut' }}
                      aria-hidden="true"
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FDF4F2] text-[#6B2A33]"
                    >
                      <Plus className="h-4 w-4" />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={btnId}
                        initial={reduced ? false : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={reduced ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeOut' }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-5 text-base leading-relaxed text-[#2B1F22]/85">
                          {item.description}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>

          <motion.div
            initial={reduced ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.05 }}
            transition={{ duration: 0.5, delay: 0.25, ease: 'easeOut' }}
            className="mt-5"
          >
            <a
              href={ctaHref}
              className="flex w-full items-center justify-center rounded-full bg-[#6B2A33] px-7 py-4 text-sm font-semibold uppercase tracking-[0.14em] text-[#FDF4F2] shadow-md transition-colors hover:bg-[#4F242D]"
            >
              {ctaLabel}
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
