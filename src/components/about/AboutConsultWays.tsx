import { motion } from 'framer-motion';
import { aboutData, isPlaceholderText, showIfRealOrDev } from '../../data/aboutData';

export function AboutConsultWays() {
  const visibleItems = aboutData.consultWays.items.filter(
    (item) => showIfRealOrDev(isPlaceholderText(item.title) || isPlaceholderText(item.detail)),
  );

  if (visibleItems.length === 0) {
    return null;
  }

  return (
    <section className="relative overflow-hidden bg-deep py-20 text-cream md:py-28">
      <img
        src={aboutData.consultWays.backgroundImage}
        alt={aboutData.consultWays.backgroundAlt}
        loading="lazy"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-25"
      />
      <div className="relative z-10 mx-auto max-w-5xl px-6 lg:px-10">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-blush">
          {aboutData.consultWays.eyebrow}
        </p>
        <h2 className="mt-4 font-serif text-3xl text-cream sm:text-5xl">
          {aboutData.consultWays.heading}
        </h2>
        <div className="mt-10 divide-y divide-cream/20 border-y border-cream/20">
          {visibleItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.1 }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              className="py-6"
            >
              <h3 className="font-serif text-2xl text-cream">{item.title}</h3>
              <p className="mt-2 text-base text-cream/85">{item.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
