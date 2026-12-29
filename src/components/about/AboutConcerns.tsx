import { motion } from 'framer-motion';
import { aboutData, isPlaceholderText, showIfRealOrDev } from '../../data/aboutData';

export function AboutConcerns() {
  if (!showIfRealOrDev(isPlaceholderText(aboutData.concerns.body))) {
    return null;
  }

  return (
    <section className="bg-cream py-20 text-ink md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 md:grid-cols-12 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.05 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="md:col-span-6"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-blush">
            {aboutData.concerns.eyebrow}
          </p>
          <h2 className="mt-4 font-serif text-3xl text-cream sm:text-4xl">
            {aboutData.concerns.heading}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-cream">
            {aboutData.concerns.body}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.05 }}
          transition={{ duration: 0.5, delay: 0.08, ease: 'easeOut' }}
          className="overflow-hidden rounded-2xl shadow-xl md:col-span-6"
        >
          <img
            src={aboutData.concerns.image}
            alt={aboutData.concerns.imageAlt}
            loading="lazy"
            className="aspect-[4/3] w-full object-cover"
          />
        </motion.div>
      </div>
    </section>
  );
}
