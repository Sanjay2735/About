import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Instagram, Mail, Phone } from 'lucide-react';
import { aboutData, brandInfo } from '../data/about';

export function AboutCTA() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['-10%', '10%']);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden py-24 text-cream md:py-32"
    >
      <motion.img
        style={{ y: bgY }}
        src={aboutData.cta.backgroundImage}
        alt={aboutData.cta.backgroundAlt}
        className="pointer-events-none absolute inset-0 h-[125%] w-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-maroon/70" />

      <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
        <h2 className="font-serif text-3xl leading-tight text-cream sm:text-5xl">
          {aboutData.cta.heading}
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-cream/90 md:text-base">
          {aboutData.cta.subtext}
        </p>

        <div className="mt-9">
          <Link
            to={aboutData.cta.buttonTo}
            className="inline-flex items-center gap-2.5 rounded-full bg-blush px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-ink transition-transform hover:-translate-y-0.5 hover:bg-cream"
          >
            {aboutData.cta.buttonLabel}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs tracking-[0.08em] text-cream">
          <a
            href={brandInfo.phonePrimaryHref}
            className="inline-flex items-center gap-2 transition-colors hover:text-blush"
          >
            <Phone className="h-3.5 w-3.5 text-blush" />
            <span>{brandInfo.phonePrimary}</span>
          </a>
          <a
            href={brandInfo.phoneSecondaryHref}
            className="inline-flex items-center gap-2 transition-colors hover:text-blush"
          >
            <Phone className="h-3.5 w-3.5 text-blush" />
            <span>{brandInfo.phoneSecondary}</span>
          </a>
          <a
            href={brandInfo.emailHref}
            className="inline-flex items-center gap-2 transition-colors hover:text-blush"
          >
            <Mail className="h-3.5 w-3.5 text-blush" />
            <span>{brandInfo.email}</span>
          </a>
          <a
            href={brandInfo.instagram}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 transition-colors hover:text-blush"
          >
            <Instagram className="h-3.5 w-3.5 text-blush" />
            <span>{brandInfo.instagramHandle}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
