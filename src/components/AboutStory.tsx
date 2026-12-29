import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { aboutData } from '../data/about';

export function AboutStory() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const mainY = useTransform(scrollYProgress, [0, 1], ['6%', '-6%']);
  const subY = useTransform(scrollYProgress, [0, 1], ['14%', '-10%']);

  return (
    <section ref={ref} className="overflow-hidden bg-deep py-24 text-cream md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-12 lg:gap-16 lg:px-10">
        {/* Left: two overlapping images */}
        <div className="relative pb-10 lg:col-span-6">
          <motion.div
            style={{ y: mainY }}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8 }}
            className="ml-auto w-[78%] overflow-hidden bg-nav shadow-2xl"
          >
            <img
              src={aboutData.story.mainImage}
              alt={aboutData.story.mainImageAlt}
              className="aspect-[4/5] w-full object-cover"
            />
          </motion.div>
          <motion.div
            style={{ y: subY }}
            initial={{ opacity: 0, x: -20, y: 24 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.85, delay: 0.12 }}
            className="absolute bottom-0 left-0 w-[56%] overflow-hidden border-4 border-deep bg-nav shadow-2xl"
          >
            <img
              src={aboutData.story.overlayImage}
              alt={aboutData.story.overlayImageAlt}
              className="aspect-[4/3] w-full object-cover"
            />
          </motion.div>
        </div>

        {/* Right: label, heading, divider, two paragraphs */}
        <div className="lg:col-span-6">
          <div className="flex items-center gap-4">
            <span className="h-px w-10 bg-blush/60" />
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-blush">
              {aboutData.story.label}
            </span>
          </div>
          <h2 className="mt-5 font-serif text-4xl leading-tight text-cream sm:text-5xl">
            {aboutData.story.headingLine1}
            <span className="font-editorial-italic mt-1 block text-blush">
              {aboutData.story.headingAccent}
            </span>
          </h2>
          <div className="my-7 h-px w-full bg-cream/15" />
          <div className="space-y-4">
            {aboutData.story.paragraphs.map((p) => (
              <p key={p} className="text-sm leading-relaxed text-cream/80 md:text-base">
                {p}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
