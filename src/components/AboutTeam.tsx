import { motion } from 'framer-motion';
import { aboutData } from '../data/about';

export function AboutTeam() {
  return (
    <section className="bg-cream py-20 text-ink md:py-28">
      <div className="mx-auto max-w-5xl px-6 lg:px-10">
        <div className="grid items-center gap-12 md:grid-cols-2 md:gap-16">
          {/* Doctor portrait centered left column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto w-full max-w-sm overflow-hidden rounded-3xl bg-nav shadow-2xl"
          >
            <img
              src={aboutData.doctor.image}
              alt={aboutData.doctor.alt}
              className="aspect-[3/4] w-full object-cover object-top"
            />
          </motion.div>

          {/* Quote centered right column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="text-center md:text-left"
          >
            <p className="text-xs font-semibold tracking-[0.22em] text-maroon">
              {aboutData.doctor.label}
            </p>
            <blockquote className="mt-5 font-editorial-italic text-3xl leading-[1.25] text-maroon sm:text-4xl md:text-5xl">
              {aboutData.doctor.quote}
            </blockquote>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
