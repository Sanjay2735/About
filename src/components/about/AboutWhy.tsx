import { motion } from 'framer-motion';
import { aboutData } from '../../data/aboutData';

export function AboutWhy() {
  return (
    <section className="bg-cream py-20 text-ink md:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-maroon">
            {aboutData.why.eyebrow}
          </p>
          <h2 className="mt-4 font-serif text-3xl text-ink sm:text-5xl">
            {aboutData.why.heading}
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {aboutData.why.items.map((item, index) => (
            <motion.div
              key={item.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.1 }}
              transition={{ duration: 0.6, delay: index * 0.06 }}
              className="rounded-2xl border border-maroon/15 bg-white p-8 shadow-sm transition-transform duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              <span className="font-editorial-italic text-2xl text-maroon">
                {item.number}
              </span>
              <h3 className="mt-4 font-serif text-2xl leading-snug text-ink">
                {item.title}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
