import { motion } from 'framer-motion';
import { aboutData, isPlaceholderText } from '../../data/aboutData';

export function AboutServices() {
  return (
    <section id="services" className="bg-nav py-20 text-cream md:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-blush">
            {aboutData.services.eyebrow}
          </p>
          <h2 className="mt-4 font-serif text-3xl text-cream sm:text-5xl">
            {aboutData.services.heading}
          </h2>
        </div>

        <div className="mt-16 space-y-16 md:space-y-24">
          {aboutData.services.items.map((service, index) => {
            const imageFirst = index % 2 === 0;
            const descIsPlaceholder = isPlaceholderText(service.description);
            const showDescription = !descIsPlaceholder || import.meta.env.DEV;

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{ duration: 0.7 }}
                className="grid items-center gap-10 md:grid-cols-12 md:gap-14"
              >
                <div
                  className={`overflow-hidden rounded-2xl border border-blush/25 shadow-xl md:col-span-6 ${
                    imageFirst ? 'md:order-1' : 'md:order-2'
                  }`}
                >
                  <img
                    src={service.image}
                    alt={service.alt}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover object-center"
                  />
                </div>

                <div
                  className={`md:col-span-6 ${
                    imageFirst ? 'md:order-2' : 'md:order-1'
                  }`}
                >
                  <span className="font-editorial-italic text-2xl text-blush">
                    {service.number}
                  </span>
                  <h3 className="mt-2 font-serif text-3xl text-cream sm:text-4xl">
                    {service.title}
                  </h3>
                  <div className="my-5 h-px w-14 bg-blush/60" />
                  {showDescription && (
                    <p className="text-base leading-relaxed text-cream/90">
                      {service.description}
                    </p>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
