import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';
import { aboutData } from '../data/about';

export function AboutServices() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section id="services" className="bg-cream py-20 text-ink md:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-12 lg:gap-16 lg:px-10">
        {/* Heading on the left */}
        <div className="lg:col-span-5">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="text-xs font-semibold tracking-[0.22em] text-maroon"
          >
            {aboutData.services.label}
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.08 }}
            className="mt-4 font-serif text-3xl leading-tight text-ink sm:text-4xl md:text-5xl"
          >
            {aboutData.services.heading}
          </motion.h2>
        </div>

        {/* Numbered list 01-05 on the right (title only where descriptions are missing) */}
        <div className="lg:col-span-7">
          {aboutData.services.items.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div key={item.number} className="overflow-hidden">
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.7, delay: index * 0.05 }}
                  style={{ originX: 0 }}
                  className="h-px w-full bg-maroon/25"
                />

                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 py-6 text-left transition-colors hover:text-maroon"
                >
                  <div className="flex items-baseline gap-5">
                    <span className="font-editorial-italic text-lg text-maroon">
                      {item.number}
                    </span>
                    <span className="font-serif text-2xl text-ink sm:text-3xl">
                      {item.title}
                    </span>
                  </div>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-maroon/30 text-maroon">
                    {isOpen ? (
                      <Minus className="h-4 w-4" />
                    ) : (
                      <Plus className="h-4 w-4" />
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="spacer"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="h-2" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            style={{ originX: 0 }}
            className="h-px w-full bg-maroon/25"
          />
        </div>
      </div>
    </section>
  );
}
