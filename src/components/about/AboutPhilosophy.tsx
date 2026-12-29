import { motion } from 'framer-motion';
import { aboutData, isPlaceholderText, showIfRealOrDev } from '../../data/aboutData';

export function AboutPhilosophy() {
  if (!showIfRealOrDev(isPlaceholderText(aboutData.philosophy.statement))) {
    return null;
  }

  return (
    <section className="bg-deep py-20 text-cream md:py-28">
      <div className="mx-auto max-w-5xl px-6 lg:px-10">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.24em] text-blush">
          {aboutData.philosophy.eyebrow}
        </p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.75 }}
          className="mt-10 grid items-center gap-10 md:grid-cols-12"
        >
          <div className="flex justify-center md:col-span-4">
            <div className="flex h-28 w-28 items-center justify-center rounded-full border border-blush/60 font-serif text-3xl tracking-widest text-blush">
              AI
            </div>
          </div>
          <div className="md:col-span-8">
            <p className="font-serif text-3xl leading-snug text-cream sm:text-4xl">
              {aboutData.philosophy.statement}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
