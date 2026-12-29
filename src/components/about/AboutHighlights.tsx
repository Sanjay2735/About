import { motion } from 'framer-motion';
import { HeartHandshake, ShieldCheck, Sparkles } from 'lucide-react';
import { aboutData } from '../../data/aboutData';

export function AboutHighlights() {
  const { heading, subtitle, cards } = aboutData.highlights;

  return (
    <section
      style={{ background: '#FDF4F2', color: '#2B1F22' }}
      className="py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Centered Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.05 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="mx-auto max-w-2xl text-center"
        >
          <h2 className="font-serif text-3xl text-[#2B1F22] sm:text-5xl">
            {heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#2B1F22]/85">
            {subtitle}
          </p>
        </motion.div>

        {/* Bento Grid — Text Boxes (same size & layout, no images) */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-12">
          {/* Left large tall text box */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.05 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="flex min-h-[360px] flex-col justify-between rounded-2xl border border-[#F7C1C1]/25 bg-gradient-to-br from-[#6B2A33] via-[#4F242D] to-[#2A1217] p-8 text-[#FDF4F2] shadow-lg sm:p-10 md:col-span-6 md:min-h-[540px]"
          >
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#F7C1C1]/40 bg-[#2A1217]/50 text-[#F7C1C1]">
              <ShieldCheck className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <span className="font-editorial-italic text-2xl text-[#F7C1C1]">
                01
              </span>
              <h3 className="mt-2 font-serif text-2xl text-[#FDF4F2] sm:text-4xl">
                {cards.left.title}
              </h3>
              <p className="mt-4 max-w-md text-base leading-relaxed text-[#FDF4F2]/85">
                Every plan begins with listening to your goals and understanding
                your skin carefully before recommending any treatment.
              </p>
            </div>
          </motion.div>

          {/* Right stacked two text boxes */}
          <div className="grid grid-cols-1 gap-6 md:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.05 }}
              transition={{ duration: 0.6, delay: 0.08, ease: 'easeOut' }}
              className="flex min-h-[258px] flex-col justify-between rounded-2xl border border-[#6B2A33]/15 bg-[#4F242D] p-7 text-[#FDF4F2] shadow-lg sm:p-8"
            >
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#F7C1C1]/40 bg-[#2A1217]/50 text-[#F7C1C1]">
                <Sparkles className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-serif text-2xl text-[#FDF4F2] sm:text-3xl">
                  {cards.rightTop.title}
                </h3>
                <p className="mt-2 text-base leading-relaxed text-[#FDF4F2]/85">
                  Result-oriented care with transparency and accessible pricing.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.05 }}
              transition={{ duration: 0.6, delay: 0.14, ease: 'easeOut' }}
              className="flex min-h-[258px] flex-col justify-between rounded-2xl border border-[#6B2A33]/15 bg-[#2A1217] p-7 text-[#FDF4F2] shadow-lg sm:p-8"
            >
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#F7C1C1]/40 bg-[#4F242D] text-[#F7C1C1]">
                <HeartHandshake className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-serif text-2xl text-[#FDF4F2] sm:text-3xl">
                  {cards.rightBottom.title}
                </h3>
                <a
                  href={cards.rightBottom.ctaHref}
                  className="mt-4 inline-flex items-center rounded-full bg-[#F7C1C1] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#2B1F22] transition-colors hover:bg-[#FDF4F2]"
                >
                  {cards.rightBottom.ctaLabel}
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
