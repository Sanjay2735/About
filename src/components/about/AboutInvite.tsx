import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { aboutData } from '../../data/aboutData';

export function AboutInvite() {
  const { slides, cards } = aboutData.invite;
  const prefersReducedMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion || paused) return;
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, 6000);
    return () => window.clearInterval(id);
  }, [prefersReducedMotion, paused, slides.length]);

  const active = slides[index];

  return (
    <section
      style={{ background: '#2A1217', color: '#FDF4F2' }}
      className="py-20 md:py-28"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        {/* Centered quote slider */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="flex min-h-[130px] items-center justify-center sm:min-h-[140px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
              >
                <h2 className="font-serif text-3xl leading-tight text-[#FDF4F2] sm:text-5xl">
                  “{active.quote}”
                </h2>
                <p className="mt-4 text-base text-[#F7C1C1] sm:text-lg">
                  {active.sub}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* 3 working slider dots */}
          <div className="mt-8 flex items-center justify-center gap-2.5">
            {slides.map((slide, dotIndex) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setIndex(dotIndex)}
                aria-label={`Show quote ${dotIndex + 1}`}
                aria-pressed={dotIndex === index}
                className={`h-2.5 rounded-full transition-all ${
                  dotIndex === index
                    ? 'w-7 bg-[#F7C1C1]'
                    : 'w-2.5 bg-[#FDF4F2]/35 hover:bg-[#FDF4F2]/60'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Two side-by-side cards */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.05 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="flex flex-col justify-between rounded-[20px] bg-[#FDF4F2] p-8 text-[#2B1F22] shadow-xl sm:p-10"
          >
            <div>
              <h3 className="font-serif text-3xl text-[#2B1F22]">
                {cards.left.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[#2B1F22]/85">
                {cards.left.body}
              </p>
            </div>
            <div className="mt-8">
              <a
                href={cards.left.ctaHref}
                className="inline-flex items-center rounded-full bg-[#2A1217] px-7 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#FDF4F2] transition-colors hover:bg-[#6B2A33]"
              >
                {cards.left.ctaLabel}
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.05 }}
            transition={{ duration: 0.55, delay: 0.08, ease: 'easeOut' }}
            className="flex flex-col justify-between rounded-[20px] bg-[#4F242D] p-8 text-[#FDF4F2] shadow-xl sm:p-10"
          >
            <div>
              <h3 className="font-serif text-3xl text-[#FDF4F2]">
                {cards.right.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[#FDF4F2]/90">
                {cards.right.body}
              </p>
            </div>
            <div className="mt-8">
              <a
                href={cards.right.ctaHref}
                className="inline-flex items-center rounded-full bg-[#F7C1C1] px-7 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#2B1F22] transition-colors hover:bg-[#FDF4F2]"
              >
                {cards.right.ctaLabel}
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
