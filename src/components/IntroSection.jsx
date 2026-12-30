import React from 'react';
import { Pill } from 'lucide-react';
import { motion } from 'framer-motion';
import { BlurWordReveal, EASE_SMOOTH } from './MotionPrimitives';

export default function IntroSection() {
  return (
    <section className="py-24 md:py-32 px-6 bg-white">
      <div className="max-w-[840px] mx-auto text-center">
        <h2 className="text-[26px] sm:text-[34px] md:text-[42px] leading-[1.35] tracking-[-0.02em] font-normal">
          <BlurWordReveal text="RxTruth" className="text-[#121D4D]" delay={0.05} />
          <motion.span
            initial={{ opacity: 0, scale: 0.4 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ type: 'spring', stiffness: 280, damping: 18, delay: 0.25 }}
            className="inline-flex align-middle items-center justify-center w-8 h-8 md:w-10 md:h-10 rounded-full bg-[#7BE3CA] text-white mx-2 shadow-xs"
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="7" y="7" width="10" height="13" rx="2.5" />
              <path d="M8.5 7V4.5a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1V7" />
              <path d="M12 11v5M9.5 13.5h5" strokeLinecap="round" />
            </svg>
          </motion.span>
          <BlurWordReveal text="transparently connects" className="text-[#7E8BB3]" delay={0.18} />
          <br className="hidden sm:inline" />
          <BlurWordReveal text="open clinical data" className="text-[#7E8BB3]" delay={0.3} />
          <motion.span
            initial={{ opacity: 0, scale: 0.4 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ type: 'spring', stiffness: 280, damping: 18, delay: 0.42 }}
            className="inline-flex align-middle items-center justify-center w-8 h-8 md:w-10 md:h-10 rounded-full bg-[#DC9EFF] text-white mx-2 shadow-xs"
          >
            <Pill className="w-4 h-4 md:w-5 md:h-5" />
          </motion.span>
          <BlurWordReveal text="and agentic AI" className="text-[#7E8BB3]" delay={0.44} />
          <br className="hidden sm:inline" />
          <BlurWordReveal text="for safer (" className="text-[#121D4D]" delay={0.55} />
          <motion.span
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.45, delay: 0.65, ease: EASE_SMOOTH }}
            className="inline-flex align-middle items-center -space-x-2 mx-1.5 origin-center"
          >
            <span className="w-8 h-8 md:w-10 md:h-10 rounded-full border-2 border-white bg-[#DBEAFE] text-[#1E40AF] text-[10.5px] font-bold inline-flex items-center justify-center shadow-xs">
              RX
            </span>
            <span className="w-8 h-8 md:w-10 md:h-10 rounded-full border-2 border-white bg-[#D1FAE5] text-[#065F46] text-[10.5px] font-bold inline-flex items-center justify-center shadow-xs">
              FDA
            </span>
            <span className="w-8 h-8 md:w-10 md:h-10 rounded-full border-2 border-white bg-[#EDE9FE] text-[#5B21B6] text-[10.5px] font-bold inline-flex items-center justify-center shadow-xs">
              CMS
            </span>
          </motion.span>
          <BlurWordReveal text=") prescription decisions" className="text-[#121D4D]" delay={0.7} />
        </h2>
      </div>
    </section>
  );
}
