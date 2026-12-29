import { motion } from 'framer-motion';
import { aboutData, isPlaceholderText, showIfRealOrDev } from '../../data/aboutData';

export function AboutDoctor() {
  const hasPlaceholder =
    isPlaceholderText(aboutData.doctor.name) ||
    isPlaceholderText(aboutData.doctor.qualifications) ||
    isPlaceholderText(aboutData.doctor.bio);

  // Hidden in production build until real doctor details are added.
  if (!showIfRealOrDev(hasPlaceholder)) {
    return null;
  }

  return (
    <section className="bg-maroon py-20 text-cream md:py-24">
      <div className="mx-auto max-w-4xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.7 }}
          className="rounded-2xl border border-blush/35 bg-nav p-8 text-center shadow-xl md:p-12"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-blush">
            {aboutData.doctor.eyebrow}
          </p>
          <h2 className="mt-4 font-serif text-3xl text-cream sm:text-4xl">
            {aboutData.doctor.name}
          </h2>
          <p className="mt-2 text-sm font-medium uppercase tracking-[0.14em] text-blush">
            {aboutData.doctor.qualifications}
          </p>
          <div className="mx-auto my-6 h-px w-16 bg-blush/60" />
          <p className="mx-auto max-w-2xl text-base leading-relaxed text-cream/95">
            {aboutData.doctor.bio}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
