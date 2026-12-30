import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionBadge, PillCTA } from './MedSyncIcons';
import { BlurWordReveal, EASE_SMOOTH } from './MotionPrimitives';

const FAQS = [
  {
    q: 'What is RxTruth?',
    a: 'RxTruth is an Open Agentic Web for Safer Prescription Decisions. It coordinates specialist AI agents to decode prescriptions, screen drug safety risks, compare medicine prices, surface FDA safety information, and find nearby pharmacies.',
  },
  {
    q: 'How does the Prescription Decoder work?',
    a: 'The Prescription Decoder identifies medicine names, active pharmaceutical salts, and brand/generic equivalents using the NIH RxNav database.',
  },
  {
    q: 'What does the Drug Safety Check cover?',
    a: 'It checks for potential drug-drug interactions, duplicate active ingredients across medications, and Narrow Therapeutic Index (NTI) related alerts.',
  },
  {
    q: 'How does RxTruth compare brand and generic prices?',
    a: 'RxTruth uses official CMS National Average Drug Acquisition Cost (NADAC) datasets to compare brand and generic medicine pricing transparently.',
  },
  {
    q: 'How does Pharmacy Discovery locate nearby pharmacies?',
    a: 'Pharmacy Discovery uses open OpenStreetMap data to find nearby community pharmacies around your location.',
  },
  {
    q: 'Where does FDA Safety Information come from?',
    a: 'RxTruth surfaces relevant drug recalls and official safety notices from public FDA safety datasets alongside your decoded prescription.',
  },
];

export default function FaqSection({ onOpenModal }) {
  const [openIdx, setOpenIdx] = useState(null);

  return (
    <section id="faq" className="py-20 md:py-28 px-6 bg-white">
      <div className="max-w-[1040px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-start">
        {/* Left Column */}
        <div className="md:col-span-5">
          <SectionBadge label="F.A.Q" />
          <h2 className="mt-4 text-[30px] sm:text-[38px] leading-[1.15] tracking-[-0.02em] font-normal">
            <BlurWordReveal text="Got Questions?" className="text-[#7E8BB3]" />
            <br />
            <BlurWordReveal text="We've Got Answers!" className="text-[#121D4D]" delay={0.14} />
          </h2>
          <div className="mt-7">
            <PillCTA
              label="Learn More"
              variant="blue"
              onClick={() => onOpenModal('Ask About RxTruth')}
            />
          </div>
        </div>

        {/* Right Column: Animated Accordion */}
        <div className="md:col-span-7 space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <motion.div
                key={item.q}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.05, ease: EASE_SMOOTH }}
                className="rounded-[18px] bg-[#F7FAFF] border border-[#EEF3FC] transition-colors hover:bg-[#F1F6FF] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="text-[14px] sm:text-[15px] font-medium text-[#121D4D]">
                    {item.q}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.22, ease: EASE_SMOOTH }}
                    className="w-7 h-7 rounded-full bg-[#8AB9FF] text-white flex items-center justify-center shrink-0 shadow-2xs"
                  >
                    <Plus className="w-3.5 h-3.5" strokeWidth={2.5} />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: EASE_SMOOTH }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-4 text-[13px] leading-[1.6] text-[#64748B]">
                        {item.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
