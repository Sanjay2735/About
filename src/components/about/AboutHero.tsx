import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { aboutData } from '../../data/aboutData';

export function AboutHero() {
  return (
    <section className="bg-maroon py-16 text-cream md:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-12 lg:gap-14 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-blush">
            {aboutData.hero.eyebrow}
          </p>
          <h1 className="mt-5 font-serif text-4xl leading-[1.08] text-cream sm:text-5xl lg:text-6xl">
            {aboutData.hero.headline}{' '}
            <span className="font-editorial-italic text-blush">
              {aboutData.hero.headlineAccent}
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-cream/90 md:text-lg">
            {aboutData.hero.subtitle}
          </p>
          <div className="mt-9">
            <a
              href={aboutData.hero.ctaHref}
              className="inline-flex items-center gap-2.5 rounded-full bg-blush px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.12em] text-ink transition-transform hover:-translate-y-0.5 hover:bg-cream"
            >
              <span>{aboutData.hero.ctaLabel}</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <div className="overflow-hidden rounded-3xl border border-blush/30 bg-nav shadow-2xl">
            <img
              src={aboutData.hero.image}
              alt={aboutData.hero.imageAlt}
              className="aspect-[4/3] w-full object-cover object-center"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
