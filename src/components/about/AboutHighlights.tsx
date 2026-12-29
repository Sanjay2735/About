import { motion } from 'framer-motion';
import { aboutData } from '../../data/aboutData';

export function AboutHighlights() {
  const { heading, subtitle, cards } = aboutData.highlights;

  return (
    <section
      style={{ background: '#FDF4F2', color: '#2B1F22' }}
      className="py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Centered Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.05 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="mx-auto max-w-2xl text-center"
        >
          <h2 className="font-serif text-3xl text-[#2B1F22] sm:text-5xl">
            {heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#2B1F22]/85">
            {subtitle}
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-12">
          {/* Left large tall card */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.05 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="group relative min-h-[360px] overflow-hidden rounded-2xl bg-[#2A1217] md:col-span-6 md:min-h-[540px]"
          >
            <img
              src={cards.left.image}
              alt={cards.left.alt}
              loading="lazy"
              className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#2A1217]/90 via-[#2A1217]/25 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-7 sm:p-8">
              <h3 className="font-serif text-2xl text-[#FDF4F2] sm:text-3xl">
                {cards.left.title}
              </h3>
            </div>
          </motion.div>

          {/* Right stacked two cards */}
          <div className="grid grid-cols-1 gap-6 md:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.05 }}
              transition={{ duration: 0.6, delay: 0.08, ease: 'easeOut' }}
              className="group relative min-h-[258px] overflow-hidden rounded-2xl bg-[#2A1217]"
            >
              <img
                src={cards.rightTop.image}
                alt={cards.rightTop.alt}
                loading="lazy"
                className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2A1217]/90 via-[#2A1217]/25 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-7 sm:p-8">
                <h3 className="font-serif text-2xl text-[#FDF4F2]">
                  {cards.rightTop.title}
                </h3>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.05 }}
              transition={{ duration: 0.6, delay: 0.14, ease: 'easeOut' }}
              className="group relative min-h-[258px] overflow-hidden rounded-2xl bg-[#2A1217]"
            >
              <img
                src={cards.rightBottom.image}
                alt={cards.rightBottom.alt}
                loading="lazy"
                className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2A1217]/90 via-[#2A1217]/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-7 sm:p-8">
                <h3 className="font-serif text-2xl text-[#FDF4F2]">
                  {cards.rightBottom.title}
                </h3>
                <a
                  href={cards.rightBottom.ctaHref}
                  className="mt-4 inline-flex items-center rounded-full bg-[#F7C1C1] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#2B1F22] transition-colors hover:bg-[#FDF4F2]"
                >
                  {cards.rightBottom.ctaLabel}
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
