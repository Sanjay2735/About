import { motion } from 'framer-motion';
import { aboutData } from '../../data/aboutData';

export function AboutIntro() {
  return (
    <section className="bg-cream py-20 text-ink md:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-maroon">
            {aboutData.intro.eyebrow}
          </p>
          <h2 className="mt-4 font-serif text-3xl leading-tight text-ink sm:text-5xl">
            {aboutData.intro.heading}{' '}
            <span className="font-editorial-italic text-maroon">
              {aboutData.intro.headingAccent}
            </span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-ink/85 md:text-lg">
            {aboutData.intro.body}
          </p>
        </motion.div>

        {/* Overlapping 3-image collage */}
        <div className="mx-auto mt-14 grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-12 md:items-center md:gap-4">
          {aboutData.intro.collage.map((photo, index) => (
            <motion.div
              key={photo.src}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.1 }}
              transition={{ duration: 0.7, delay: index * 0.1 }}
              className={`overflow-hidden rounded-2xl border-4 border-cream shadow-xl ${
                index === 1
                  ? 'md:col-span-6 md:z-10 md:-mx-4'
                  : 'md:col-span-3'
              }`}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className={`w-full object-cover object-center ${
                  index === 1 ? 'aspect-[4/3]' : 'aspect-[4/5]'
                }`}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
