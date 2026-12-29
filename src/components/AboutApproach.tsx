import { motion } from 'framer-motion';
import { aboutData } from '../data/about';

export function AboutApproach() {
  return (
    <section className="bg-white py-20 text-ink md:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <p className="text-xs font-semibold tracking-[0.22em] text-maroon">
          {aboutData.approach.label}
        </p>

        <div className="mt-14 space-y-12 md:mt-16">
          {aboutData.approach.steps.map((step, index) => (
            <div key={step.number} className="relative">
              <div className="grid items-end gap-6 pb-4 md:grid-cols-12 md:gap-10">
                {/* Large, high-contrast maroon numerals */}
                <div className="md:col-span-4">
                  <span className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.2em] text-maroon">
                    {step.label}
                  </span>
                  <motion.div
                    initial={{ y: 40, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{
                      duration: 0.75,
                      delay: index * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="font-serif text-[5.5rem] leading-[0.88] tracking-tight text-maroon sm:text-[7rem] lg:text-[8.5rem]"
                  >
                    {step.number}
                  </motion.div>
                </div>

                {/* Text block */}
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.65, delay: 0.1 + index * 0.08 }}
                  className="pb-2 md:col-span-8"
                >
                  <h3 className="font-serif text-2xl text-ink sm:text-3xl">
                    {step.title}
                  </h3>
                  {step.description && (
                    <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink/75 md:text-base">
                      {step.description}
                    </p>
                  )}
                </motion.div>
              </div>

              {/* Horizontal baseline rule */}
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.8, delay: index * 0.08 }}
                style={{ originX: 0 }}
                className="h-px w-full bg-maroon/40"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
