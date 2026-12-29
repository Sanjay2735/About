import { motion } from 'framer-motion';
import { Clock, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { aboutData, contactDetails } from '../../data/aboutData';

export function AboutCTA() {
  return (
    <section
      id="consultation"
      className="relative overflow-hidden bg-maroon py-20 text-cream md:py-28"
    >
      <img
        src={aboutData.cta.backgroundImage}
        alt={aboutData.cta.backgroundAlt}
        loading="lazy"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-25"
      />
      <div className="absolute inset-0 bg-maroon/75" />

      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-blush">
            {aboutData.cta.eyebrow}
          </p>
          <h2 className="mt-4 font-serif text-3xl text-cream sm:text-5xl">
            {aboutData.cta.heading}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-cream/95 md:text-lg">
            {aboutData.cta.subtitle}
          </p>
          <div className="mt-9">
            <a
              href={contactDetails.phonePrimaryHref}
              className="inline-flex items-center justify-center rounded-full bg-blush px-8 py-4 text-sm font-semibold uppercase tracking-[0.14em] text-ink shadow-lg transition-transform hover:-translate-y-0.5 hover:bg-cream"
            >
              {aboutData.cta.buttonLabel}
            </a>
          </div>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-6 rounded-2xl border border-blush/25 bg-deep/75 p-6 text-left backdrop-blur-sm sm:grid-cols-2 md:p-8 lg:grid-cols-3">
          <a
            href={contactDetails.phonePrimaryHref}
            className="flex items-start gap-3 text-base text-cream transition-colors hover:text-blush"
          >
            <Phone className="mt-1 h-5 w-5 shrink-0 text-blush" />
            <span>
              {contactDetails.phonePrimary}
              <br />
              {contactDetails.phoneSecondary}
            </span>
          </a>

          <a
            href={contactDetails.emailHref}
            className="flex items-start gap-3 text-base text-cream transition-colors hover:text-blush"
          >
            <Mail className="mt-1 h-5 w-5 shrink-0 text-blush" />
            <span className="break-all">{contactDetails.email}</span>
          </a>

          <a
            href={contactDetails.instagram}
            target="_blank"
            rel="noreferrer"
            className="flex items-start gap-3 text-base text-cream transition-colors hover:text-blush"
          >
            <Instagram className="mt-1 h-5 w-5 shrink-0 text-blush" />
            <span>{contactDetails.instagramHandle}</span>
          </a>

          <div className="flex items-start gap-3 text-base text-cream sm:col-span-2">
            <MapPin className="mt-1 h-5 w-5 shrink-0 text-blush" />
            <span>{contactDetails.address}</span>
          </div>

          <div className="flex items-start gap-3 text-base text-cream">
            <Clock className="mt-1 h-5 w-5 shrink-0 text-blush" />
            <span>{contactDetails.hours}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
