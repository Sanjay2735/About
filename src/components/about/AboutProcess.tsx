import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { aboutData } from '../../data/aboutData';

function StepNumber({
  target,
  active,
  reduced,
}: {
  target: number;
  active: boolean;
  reduced: boolean;
}) {
  const [value, setValue] = useState(reduced ? target : 0);

  useEffect(() => {
    if (reduced) {
      setValue(target);
      return;
    }
    if (!active) {
      setValue(0);
      return;
    }
    const duration = 650;
    const start = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, target, reduced]);

  return (
    <span aria-hidden="true">
      0{value}
    </span>
  );
}

export function AboutProcess() {
  const { label, heading, steps, photos } = aboutData.process;
  const reduced = Boolean(useReducedMotion());
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: false, amount: 0.12 });

  const headingWords = heading.split(' ');

  return (
    <section
      ref={sectionRef}
      data-no-replay
      style={{ background: '#FDF4F2', color: '#2B1F22' }}
      className="pb-20 pt-8 md:pb-28 md:pt-12"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Label & Heading */}
        <motion.span
          initial={reduced ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.05 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="inline-flex items-center rounded-full border border-[#6B2A33]/25 bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#6B2A33]"
        >
          {label}
        </motion.span>

        <h2
          aria-label={heading}
          className="mt-5 font-serif text-3xl leading-tight text-[#2B1F22] sm:text-5xl"
        >
          <span aria-hidden="true">
            {headingWords.map((word, idx) => (
              <motion.span
                key={`${word}-${idx}`}
                className="mr-[0.26em] inline-block"
                initial={reduced ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.05 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.05,
                  ease: 'easeOut',
                }}
              >
                {word}
              </motion.span>
            ))}
          </span>
        </h2>

        {/* Staggered grid of number cards & photos */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {/* Row 1: 01 card, photo 1, 02 card */}
          <motion.div
            initial={reduced ? false : { opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            whileHover={reduced ? undefined : { y: -6 }}
            viewport={{ once: false, amount: 0.05 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="flex flex-col justify-between rounded-2xl border border-[#6B2A33]/12 bg-white p-8 shadow-sm transition-shadow hover:shadow-md"
          >
            <span className="font-serif text-6xl text-[#6B2A33]">
              <span className="sr-only">{steps[0].label}</span>
              <StepNumber target={steps[0].num} active={inView} reduced={reduced} />
            </span>
            <div className="mt-8">
              <h3 className="font-serif text-2xl text-[#2B1F22]">{steps[0].title}</h3>
              <p className="mt-2 text-base text-[#2B1F22]/80">{steps[0].description}</p>
            </div>
          </motion.div>

          <motion.div
            initial={reduced ? false : { opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.05 }}
            transition={{ duration: 0.55, delay: 0.08, ease: 'easeOut' }}
            className="self-center overflow-hidden rounded-2xl shadow-md"
          >
            <img
              src={photos.first.src}
              alt={photos.first.alt}
              loading="lazy"
              className="h-[200px] w-full object-cover md:h-[210px]"
            />
          </motion.div>

          <motion.div
            initial={reduced ? false : { opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            whileHover={reduced ? undefined : { y: -6 }}
            viewport={{ once: false, amount: 0.05 }}
            transition={{ duration: 0.55, delay: 0.14, ease: 'easeOut' }}
            className="flex flex-col justify-between rounded-2xl border border-[#6B2A33]/12 bg-white p-8 shadow-sm transition-shadow hover:shadow-md"
          >
            <span className="font-serif text-6xl text-[#6B2A33]">
              <span className="sr-only">{steps[1].label}</span>
              <StepNumber target={steps[1].num} active={inView} reduced={reduced} />
            </span>
            <div className="mt-8">
              <h3 className="font-serif text-2xl text-[#2B1F22]">{steps[1].title}</h3>
              <p className="mt-2 text-base text-[#2B1F22]/80">{steps[1].description}</p>
            </div>
          </motion.div>

          {/* Row 2: photo 2 (spans 1 col), 03 card (spans 2 cols) */}
          <motion.div
            initial={reduced ? false : { opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.05 }}
            transition={{ duration: 0.55, delay: 0.1, ease: 'easeOut' }}
            className="self-center overflow-hidden rounded-2xl shadow-md"
          >
            <img
              src={photos.second.src}
              alt={photos.second.alt}
              loading="lazy"
              className="h-[200px] w-full object-cover md:h-[210px]"
            />
          </motion.div>

          <motion.div
            initial={reduced ? false : { opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            whileHover={reduced ? undefined : { y: -6 }}
            viewport={{ once: false, amount: 0.05 }}
            transition={{ duration: 0.55, delay: 0.16, ease: 'easeOut' }}
            className="flex flex-col justify-between rounded-2xl border border-[#6B2A33]/12 bg-white p-8 shadow-sm transition-shadow hover:shadow-md md:col-span-2"
          >
            <span className="font-serif text-6xl text-[#6B2A33]">
              <span className="sr-only">{steps[2].label}</span>
              <StepNumber target={steps[2].num} active={inView} reduced={reduced} />
            </span>
            <div className="mt-8">
              <h3 className="font-serif text-2xl text-[#2B1F22]">{steps[2].title}</h3>
              <p className="mt-2 text-base text-[#2B1F22]/80">{steps[2].description}</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
