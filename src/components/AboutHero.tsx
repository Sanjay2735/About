import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Sparkles, HeartHandshake, ShieldCheck } from 'lucide-react';
import { aboutData } from '../data/about';

const cardIcons = [ShieldCheck, HeartHandshake, Sparkles];

export function AboutHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '6%']);
  const words = aboutData.hero.headlineLine1.split(' ');

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-cream pb-20 pt-14 text-ink md:pb-28 md:pt-20"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Eyebrow pill */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-8 flex w-fit items-center gap-2 rounded-full border border-maroon/25 px-4 py-1.5 text-[10px] font-medium tracking-[0.2em] text-maroon md:text-[11px]"
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span>{aboutData.hero.eyebrow}</span>
        </motion.div>

        {/* Centered serif headline with upward word reveal */}
        <div className="relative mx-auto max-w-4xl text-center">
          <h1 className="font-serif text-4xl leading-[1.1] tracking-tight text-ink sm:text-5xl md:text-7xl">
            <span className="inline-flex flex-wrap justify-center gap-x-[0.28em]">
              {words.map((word, index) => (
                <span key={`${word}-${index}`} className="inline-block overflow-hidden pb-1">
                  <motion.span
                    className="inline-block"
                    initial={{ y: '110%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{
                      duration: 0.7,
                      delay: 0.1 + index * 0.1,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </span>
            <span className="block overflow-hidden pt-1">
              <motion.span
                className="font-editorial-italic inline-block text-maroon"
                initial={{ y: '110%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{
                  duration: 0.8,
                  delay: 0.45,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {aboutData.hero.headlineAccent}
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-ink/80 md:text-base"
          >
            {aboutData.hero.subtitle}
          </motion.p>

          {/* Rotating circular 7+ Years badge */}
          <div className="pointer-events-none absolute -right-2 top-0 hidden h-28 w-28 md:block lg:-right-12 lg:top-2">
            <motion.svg
              viewBox="0 0 120 120"
              className="h-full w-full text-maroon"
              animate={{ rotate: 360 }}
              transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
              aria-hidden="true"
            >
              <defs>
                <path
                  id="badgeCirclePath"
                  d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
                />
              </defs>
              <text
                fill="currentColor"
                fontSize="9.5"
                fontWeight="600"
                letterSpacing="2.4"
              >
                <textPath href="#badgeCirclePath">
                  {aboutData.hero.badgeText}
                </textPath>
              </text>
            </motion.svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-serif text-lg text-maroon">
                {aboutData.hero.badgeCenter}
              </span>
            </div>
          </div>
        </div>

        {/* Hero image with clean uncropped framing (no cards covering logo/wall text) */}
        <div className="mx-auto mt-12 max-w-5xl md:mt-16">
          <div className="overflow-hidden rounded-[2rem] border border-maroon/15 bg-nav shadow-xl">
            <motion.img
              style={{ y: imageY }}
              src={aboutData.hero.primaryImage}
              alt={aboutData.hero.primaryImageAlt}
              className="w-full object-contain md:max-h-[620px] md:object-cover md:object-center"
            />
          </div>

          {/* Info cards positioned cleanly below the photo so nothing on the wall/logo is covered */}
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {aboutData.hero.floatingCards.map((card, index) => {
              const Icon = cardIcons[index % cardIcons.length];
              return (
                <motion.div
                  key={card.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: [0, -5, 0] }}
                  transition={{
                    opacity: { duration: 0.6, delay: 0.65 + index * 0.1 },
                    y: {
                      duration: 4.5 + index * 0.5,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      delay: index * 0.25,
                    },
                  }}
                  className="rounded-2xl border border-maroon/15 bg-white p-5 shadow-md"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blush/50 text-maroon">
                      <Icon className="h-4 w-4" />
                    </span>
                    <p className="font-serif text-sm text-ink">{card.label}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
