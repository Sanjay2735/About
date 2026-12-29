import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { HeartHandshake, Plus, Sparkles } from 'lucide-react';
import { aboutData, contactDetails } from '../../data/aboutData';

const trustCss = `
.al h2.trust-title{
  margin:16px auto 0;
  max-width:900px;
  text-align:center;
  font-size:clamp(28px,3vw,46px);
  line-height:1.3;
}
`;

function CountUp({
  target,
  suffix,
  active,
  reduced,
}: {
  target: number;
  suffix: string;
  active: boolean;
  reduced: boolean;
}) {
  const [count, setCount] = useState(reduced ? target : 0);

  useEffect(() => {
    if (reduced) {
      setCount(target);
      return;
    }
    if (!active) {
      setCount(0);
      return;
    }
    const duration = 700;
    const start = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, target, reduced]);

  return (
    <span aria-hidden="true">
      {count}
      {suffix}
    </span>
  );
}

export function AboutTrust() {
  const { label, statementBefore, statementAfter, caption, photos, stats } =
    aboutData.trust;
  const reduced = Boolean(useReducedMotion());
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: false, amount: 0.15 });

  const beforeWords = statementBefore.split(' ');
  const afterWords = statementAfter.split(' ');
  const fullSentence = `${statementBefore} ${statementAfter}`;

  return (
    <section
      ref={sectionRef}
      data-no-replay
      style={{ background: '#FDF4F2', color: '#2B1F22' }}
      className="py-14"
    >
      <style>{trustCss}</style>
      <div className="mx-auto max-w-6xl px-6 text-center lg:px-10">
        {/* 1. "Trusted care" label: fades down, sparkle rotates once */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: -14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.05 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#6B2A33]"
        >
          <motion.span
            className="inline-flex"
            initial={reduced ? false : { rotate: -180, opacity: 0 }}
            whileInView={{ rotate: 0, opacity: 1 }}
            viewport={{ once: false, amount: 0.05 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            aria-hidden="true"
          >
            <Sparkles className="h-3.5 w-3.5" />
          </motion.span>
          <span>{label}</span>
        </motion.div>

        {/* 2. Statement: word-by-word rise + 3. Heart pill pop & pulse */}
        <h2 aria-label={fullSentence} className="trust-title font-serif text-[#2B1F22]">
          <span aria-hidden="true">
            {beforeWords.map((word, idx) => (
              <motion.span
                key={`b-${word}-${idx}`}
                className="inline-block mr-[0.26em]"
                initial={reduced ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.05 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.04,
                  ease: 'easeOut',
                }}
              >
                {word}
              </motion.span>
            ))}

            <motion.span
              className="mx-1 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#6B2A33] align-middle text-[#FDF4F2] sm:h-9 sm:w-9"
              initial={reduced ? false : { scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: false, amount: 0.05 }}
              transition={{
                type: 'spring',
                stiffness: 280,
                damping: 16,
                delay: beforeWords.length * 0.04,
              }}
            >
              <motion.span
                className="inline-flex"
                animate={
                  reduced
                    ? undefined
                    : { scale: [1, 1.15, 1] }
                }
                transition={
                  reduced
                    ? undefined
                    : {
                        duration: 1.8,
                        repeat: Infinity,
                        repeatDelay: 1.2,
                        ease: 'easeInOut',
                      }
                }
              >
                <HeartHandshake className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
              </motion.span>
            </motion.span>{' '}

            {afterWords.map((word, idx) => (
              <motion.span
                key={`a-${word}-${idx}`}
                className="inline-block mr-[0.26em]"
                initial={reduced ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.05 }}
                transition={{
                  duration: 0.45,
                  delay: (beforeWords.length + 1 + idx) * 0.04,
                  ease: 'easeOut',
                }}
              >
                {word}
              </motion.span>
            ))}
          </span>
        </h2>

        {/* 4. Round photos: spread apart -> slide together, hover lift, "+" rotates last */}
        <div className="mt-7 flex flex-col items-center">
          <div className="flex items-center justify-center">
            {photos.map((photo, i) => {
              const offset = (i - 1) * 26;
              return (
                <motion.div
                  key={photo.src}
                  initial={reduced ? false : { opacity: 0, x: offset }}
                  whileInView={{ opacity: 1, x: 0 }}
                  whileHover={reduced ? undefined : { y: -6, zIndex: 10 }}
                  viewport={{ once: false, amount: 0.05 }}
                  transition={{
                    duration: 0.55,
                    delay: 0.1 + i * 0.08,
                    ease: 'easeOut',
                  }}
                  className={`relative h-14 w-14 overflow-hidden rounded-full border-2 border-[#FDF4F2] bg-[#4F242D] shadow-md ${
                    i > 0 ? '-ml-3' : ''
                  }`}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </motion.div>
              );
            })}
            <motion.a
              href={contactDetails.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="See inside AISkin on Instagram"
              initial={reduced ? false : { opacity: 0, scale: 0.5, rotate: -180 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              whileHover={reduced ? undefined : { y: -6 }}
              viewport={{ once: false, amount: 0.05 }}
              transition={{ duration: 0.55, delay: 0.4, ease: 'easeOut' }}
              className="relative -ml-3 inline-flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#FDF4F2] bg-[#6B2A33] text-[#FDF4F2] shadow-md transition-colors hover:bg-[#4F242D]"
            >
              <Plus className="h-5 w-5" />
            </motion.a>
          </div>
          <p className="mt-2.5 text-sm font-medium text-[#2B1F22]/80">{caption}</p>
        </div>

        {/* 5, 6, 7. Cards: rise one by one, lift on hover, count up, dots fill sequentially */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {stats.map((stat, index) => {
            const numeric = parseInt(stat.value, 10);
            const suffix = stat.value.replace(String(numeric), '');

            return (
              <motion.div
                key={stat.value}
                initial={reduced ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={reduced ? undefined : { y: -6 }}
                viewport={{ once: false, amount: 0.05 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                  ease: 'easeOut',
                }}
                className="rounded-2xl border border-[#6B2A33]/12 bg-white px-5 py-7 text-center shadow-sm transition-shadow hover:shadow-md"
              >
                <span className="block font-serif text-5xl text-[#2B1F22]">
                  <span className="sr-only">{stat.value}</span>
                  <CountUp
                    target={numeric}
                    suffix={suffix}
                    active={inView}
                    reduced={reduced}
                  />
                </span>
                <p className="mt-2 text-sm text-[#2B1F22]/80 sm:text-base">
                  {stat.caption}
                </p>
                <div
                  className="mt-4 flex items-center justify-center gap-2"
                  aria-hidden="true"
                >
                  {[1, 2, 3].map((dot) => {
                    const filled = dot <= stat.dots;
                    return (
                      <motion.span
                        key={dot}
                        initial={
                          reduced
                            ? false
                            : { scale: filled ? 0.5 : 1, opacity: filled ? 0.25 : 1 }
                        }
                        whileInView={{ scale: 1, opacity: 1 }}
                        viewport={{ once: false, amount: 0.05 }}
                        transition={{
                          duration: 0.3,
                          delay: 0.72 + dot * 0.12,
                          ease: 'easeOut',
                        }}
                        className={`h-2 w-2 rounded-full ${
                          filled ? 'bg-[#6B2A33]' : 'bg-[#6B2A33]/20'
                        }`}
                      />
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
