import { motion } from 'framer-motion';
import { aboutData, isPlaceholderText, showIfRealOrDev } from '../../data/aboutData';

export function AboutJourney() {
  const hasPlaceholder =
    isPlaceholderText(aboutData.journey.body) ||
    isPlaceholderText(aboutData.journey.accentLine);

  if (!showIfRealOrDev(hasPlaceholder)) {
    return null;
  }

  return (
    <section className="journey-white bg-white py-20 text-ink md:py-28">
      <div className="mx-auto max-w-5xl px-6 text-center lg:px-10">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-maroon">
          {aboutData.journey.eyebrow}
        </p>
        <h2 className="mt-4 font-serif text-3xl text-ink sm:text-5xl">
          {aboutData.journey.heading}
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-ink">
          {aboutData.journey.body}
        </p>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {aboutData.journey.photos.map((photo, index) => (
            <motion.div
              key={photo.src}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.05 }}
              transition={{ duration: 0.5, delay: index * 0.06, ease: 'easeOut' }}
              className="overflow-hidden rounded-xl shadow-md"
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </motion.div>
          ))}
        </div>

        <p className="mt-10 font-editorial-italic text-2xl text-maroon sm:text-3xl">
          {aboutData.journey.accentLine}
        </p>
      </div>
    </section>
  );
}
