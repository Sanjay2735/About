import { motion } from 'framer-motion';
import { aboutData } from '../../data/aboutData';

export function AboutStory() {
  return (
    <section className="bg-cream py-20 text-ink md:py-28">
      <div className="mx-auto max-w-5xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-maroon">
            {aboutData.story.eyebrow}
          </p>
          <h2 className="mt-4 font-serif text-3xl text-ink sm:text-5xl">
            {aboutData.story.heading}
          </h2>
          <div className="mx-auto mt-8 max-w-3xl space-y-5 text-base leading-relaxed text-ink/85 md:text-lg">
            {aboutData.story.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </motion.div>

        {/* Small stacked photo strip */}
        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {aboutData.story.photos.map((photo, index) => (
            <motion.div
              key={photo.src}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.1 }}
              transition={{ duration: 0.65, delay: index * 0.08 }}
              className="overflow-hidden rounded-2xl shadow-lg"
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover object-center"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
