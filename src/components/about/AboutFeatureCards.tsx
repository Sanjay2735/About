import { motion } from 'framer-motion';
import { aboutData, isPlaceholderText, showIfRealOrDev } from '../../data/aboutData';

export function AboutFeatureCards() {
  const visibleItems = aboutData.featureCards.items.filter(
    (item) => showIfRealOrDev(isPlaceholderText(item.title) || isPlaceholderText(item.body)),
  );

  if (visibleItems.length === 0) {
    return null;
  }

  return (
    <section className="relative overflow-hidden bg-cream py-20 md:py-28">
      <img
        src={aboutData.featureCards.backgroundImage}
        alt={aboutData.featureCards.backgroundAlt}
        loading="lazy"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-100"
      />
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex justify-center">
          <p className="rounded-full bg-deep px-5 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-cream">
            {aboutData.featureCards.eyebrow}
          </p>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {visibleItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.1 }}
              transition={{ duration: 0.65, delay: index * 0.08 }}
              className="rounded-2xl border border-blush/25 bg-deep p-8 text-center text-cream shadow-xl"
            >
              <h3 className="font-serif text-2xl text-cream">{item.title}</h3>
              <p className="mt-4 text-base leading-relaxed text-cream/85">{item.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
