import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Droplet, Leaf, Syringe, Waves, Zap } from 'lucide-react';
import { aboutData } from '../../data/aboutData';

const iconMap = {
  droplet: Droplet,
  waves: Waves,
  syringe: Syringe,
  zap: Zap,
  leaf: Leaf,
} as const;

export function AboutServiceCards() {
  const { heading, subtitle, ctaLabel, ctaHref, linkLabel, items } =
    aboutData.serviceCards;
  const reduced = Boolean(useReducedMotion());
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? 'skin');

  return (
    <section
      data-no-replay
      style={{ background: '#F6E9E6', color: '#2B1F22' }}
      className="py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {/* Cell 1: Heading, short line, CTA button */}
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.05 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="flex flex-col justify-center p-2 sm:p-4"
          >
            <h2 className="font-serif text-4xl text-[#2B1F22] sm:text-5xl">
              {heading}
            </h2>
            <p className="mt-4 max-w-xs text-base leading-relaxed text-[#2B1F22]/85">
              {subtitle}
            </p>
            <div className="mt-7">
              <a
                href={ctaHref}
                className="inline-flex items-center rounded-full bg-[#6B2A33] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FDF4F2] shadow-md transition-colors hover:bg-[#4F242D]"
              >
                {ctaLabel}
              </a>
            </div>
          </motion.div>

          {/* 5 Service Cards */}
          {items.map((item, idx) => {
            const Icon = iconMap[item.icon as keyof typeof iconMap] ?? Droplet;
            const isActive = activeId === item.id;

            return (
              <motion.div
                key={item.id}
                onMouseEnter={() => setActiveId(item.id)}
                onClick={() => setActiveId(item.id)}
                onFocus={() => setActiveId(item.id)}
                tabIndex={0}
                initial={
                  reduced
                    ? false
                    : { opacity: 0, y: 26, rotate: idx % 2 === 0 ? -4 : 4 }
                }
                whileInView={{
                  opacity: 1,
                  y: 0,
                  rotate: isActive && !reduced ? -3 : 0,
                }}
                viewport={{ once: false, amount: 0.05 }}
                transition={{
                  opacity: { duration: 0.45, delay: idx * 0.07, ease: 'easeOut' },
                  y: { duration: 0.45, delay: idx * 0.07, ease: 'easeOut' },
                  rotate: { type: 'spring', stiffness: 260, damping: 22 },
                }}
                className={`flex cursor-pointer flex-col justify-between rounded-[20px] p-7 shadow-md transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6B2A33] sm:p-8 ${
                  isActive
                    ? 'bg-[#2A1217] text-[#FDF4F2] max-sm:!transform-none'
                    : 'bg-white text-[#2B1F22] hover:bg-[#FDF4F2]'
                }`}
              >
                <div>
                  <motion.span
                    key={`${item.id}-${isActive ? 'active' : 'idle'}`}
                    initial={false}
                    animate={
                      isActive && !reduced
                        ? { y: [0, -6, 0], scale: [1, 1.12, 1] }
                        : { y: 0, scale: 1 }
                    }
                    transition={{ duration: 0.45, ease: 'easeOut' }}
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-full ${
                      isActive
                        ? 'bg-[#4F242D] text-[#F7C1C1]'
                        : 'bg-[#F6E9E6] text-[#6B2A33]'
                    }`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </motion.span>

                  <h3
                    className={`mt-5 font-serif text-2xl ${
                      isActive ? 'text-[#FDF4F2]' : 'text-[#2B1F22]'
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p
                    className={`mt-3 text-base leading-relaxed ${
                      isActive ? 'text-[#FDF4F2]/85' : 'text-[#2B1F22]/80'
                    }`}
                  >
                    {item.description}
                  </p>
                </div>

                <div className="mt-6">
                  <a
                    href={ctaHref}
                    className={`inline-flex items-center gap-1.5 text-sm font-semibold transition-colors ${
                      isActive
                        ? 'text-[#F7C1C1] hover:text-[#FDF4F2]'
                        : 'text-[#6B2A33] hover:text-[#4F242D]'
                    }`}
                  >
                    <span>{linkLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
