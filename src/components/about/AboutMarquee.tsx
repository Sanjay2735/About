import { motion } from 'framer-motion';
import { aboutData } from '../../data/aboutData';

export function AboutMarquee() {
  const repeated = [...aboutData.marquee.items, ...aboutData.marquee.items];

  return (
    <div
      className="overflow-hidden bg-maroon py-4 text-cream"
      aria-label="AISkin brand highlights"
    >
      <motion.div
        className="flex w-max items-center whitespace-nowrap"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
      >
        {repeated.map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="flex items-center gap-10 pr-10 font-serif text-sm uppercase tracking-[0.2em] text-cream sm:text-base"
          >
            <span>{item}</span>
            <span className="h-1.5 w-1.5 rounded-full bg-blush" aria-hidden="true" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}
