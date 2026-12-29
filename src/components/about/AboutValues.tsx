import { motion, useReducedMotion } from 'framer-motion';
import { Eye, HeartHandshake, ShieldCheck, Sparkles, Target } from 'lucide-react';

const values = [
  { id: 'care', label: 'Personalized Care', Icon: Sparkles },
  { id: 'trust', label: 'Trust & Transparency', Icon: HeartHandshake },
  { id: 'warmth', label: 'Warm Hospitality', Icon: ShieldCheck },
  { id: 'results', label: 'Result-oriented', Icon: Target },
] as const;

export function AboutValues() {
  const reduced = Boolean(useReducedMotion());

  return (
    <section
      data-no-replay
      style={{ background: '#F6E9E6', color: '#2B1F22' }}
      className="py-20 md:py-24"
    >
      <div className="mx-auto max-w-5xl px-6 lg:px-10">
        {/* Heading */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.05 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#6B2A33]">
            About AISkin
          </p>
          <h2 className="mt-3 font-serif text-3xl leading-tight text-[#2B1F22] sm:text-5xl">
            Our Identity,
            <br />
            Vision and Values
          </h2>
        </motion.div>

        {/* Overlapping maroon pill bar */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.05 }}
          transition={{ duration: 0.6, delay: 0.08, ease: 'easeOut' }}
          className="relative z-10 mx-auto mt-10 max-w-3xl rounded-3xl bg-[#6B2A33] px-6 py-7 text-[#FDF4F2] shadow-xl sm:px-10"
        >
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
            {values.map(({ id, label, Icon }) => (
              <div key={id} className="flex flex-col items-center text-center">
                <Icon className="h-6 w-6 text-[#F7C1C1]" aria-hidden="true" />
                <span className="mt-2.5 text-sm font-medium leading-snug text-[#FDF4F2]">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Overlapping lower Vision & Mission card */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.05 }}
          transition={{ duration: 0.6, delay: 0.14, ease: 'easeOut' }}
          className="-mt-10 rounded-3xl border border-[#6B2A33]/10 bg-white px-7 pb-10 pt-20 shadow-md sm:px-12 sm:pb-12 sm:pt-20"
        >
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-0">
            <div className="md:border-r md:border-[#6B2A33]/20 md:pr-10">
              <div className="flex items-center gap-3">
                <Eye className="h-6 w-6 text-[#6B2A33]" aria-hidden="true" />
                <h3 className="font-serif text-2xl text-[#2B1F22]">Vision</h3>
              </div>
              <p className="mt-4 text-base leading-relaxed text-[#2B1F22]/85">
                To offer personalized, result-oriented aesthetic care in a safe,
                warm, and trustworthy space.
              </p>
            </div>

            <div className="md:pl-10">
              <div className="flex items-center gap-3">
                <Target className="h-6 w-6 text-[#6B2A33]" aria-hidden="true" />
                <h3 className="font-serif text-2xl text-[#2B1F22]">Mission</h3>
              </div>
              <p className="mt-4 text-base leading-relaxed text-[#2B1F22]/85">
                To combine refined clinical experiences with warmth,
                transparency, and accessible pricing for every patient.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
