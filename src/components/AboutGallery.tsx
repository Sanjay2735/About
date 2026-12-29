import { motion } from 'framer-motion';
import { aboutData } from '../data/about';

export function AboutGallery() {
  return (
    <section className="bg-white py-20 text-ink md:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <p className="text-xs font-semibold tracking-[0.22em] text-maroon">
          {aboutData.gallery.label}
        </p>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {aboutData.gallery.items.map((item, index) => (
            <motion.figure
              key={item.id}
              initial={{ clipPath: 'inset(12% 0% 0% 0%)', opacity: 0.25 }}
              whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{
                duration: 0.8,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group overflow-hidden rounded-2xl bg-cream"
            >
              <div className="overflow-hidden">
                <img
                  src={item.image}
                  alt={item.alt}
                  className="aspect-[3/4] w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <figcaption className="px-2 py-3 text-xs font-medium tracking-[0.14em] text-ink/80">
                {item.caption}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
