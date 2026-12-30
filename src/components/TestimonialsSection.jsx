import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Cpu } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionBadge } from './MedSyncIcons';
import { BlurWordReveal, FadeSlideUp, EASE_SMOOTH } from './MotionPrimitives';

const AGENT_MODULES = [
  {
    title: 'Prescription Decoder Agent',
    source: 'NIH RxNav • Active Salt & Brand Resolution',
    summary:
      'Extracts medicine names from prescription inputs and normalizes them against NIH RxNav to clearly identify active salts, strengths, and equivalent brand or generic formulations.',
    image: '/images/testimonial-woman.jpg',
    initials: 'RX',
    avatarBg: 'bg-[#DBEAFE] text-[#1E40AF]',
  },
  {
    title: 'Drug Safety Check Agent',
    source: 'Interaction & Narrow Therapeutic Index Screening',
    summary:
      'Cross-checks active ingredients across multiple prescriptions to flag drug-drug interactions, duplicate active ingredients, and Narrow Therapeutic Index (NTI) alerts.',
    image: '/images/step1-man.jpg',
    initials: 'SF',
    avatarBg: 'bg-[#D1FAE5] text-[#065F46]',
  },
  {
    title: 'Price Comparison Agent',
    source: 'CMS NADAC • Brand vs. Generic Benchmarks',
    summary:
      'Queries CMS National Average Drug Acquisition Cost (NADAC) datasets so users can compare brand and generic medicine pricing transparently without hidden markups.',
    image: '/images/step2-women.jpg',
    initials: 'PR',
    avatarBg: 'bg-[#EDE9FE] text-[#5B21B6]',
  },
  {
    title: 'Pharmacy Discovery Agent',
    source: 'OpenStreetMap • Local Pharmacy Locator',
    summary:
      'Uses open OpenStreetMap geospatial data to surface nearby pharmacies, making it straightforward to locate accessible dispensing options.',
    image: '/images/step3-man.jpg',
    initials: 'PM',
    avatarBg: 'bg-[#FEF3C7] text-[#92400E]',
  },
  {
    title: 'FDA Safety Information Agent',
    source: 'OpenFDA • Drug Recalls & Safety Notices',
    summary:
      'Retrieves relevant FDA drug recall notices and official safety communications tied to the decoded medication so critical warnings are never overlooked.',
    image: '/images/testimonial-woman.jpg',
    initials: 'FD',
    avatarBg: 'bg-[#FCE7F3] text-[#9D174D]',
  },
  {
    title: 'Multi-Agent Orchestrator',
    source: 'Coordinated Agentic Pipeline',
    summary:
      'Coordinates all specialist agents in parallel—combining RxNav decoding, safety screening, CMS NADAC pricing, FDA recalls, and OpenStreetMap pharmacy results into one clear view.',
    image: '/images/step1-man.jpg',
    initials: 'AI',
    avatarBg: 'bg-[#E0F2FE] text-[#0369A1]',
  },
];

export default function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const current = AGENT_MODULES[index];

  const handlePrev = () => {
    setDirection(-1);
    setIndex((prev) => (prev === 0 ? AGENT_MODULES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setDirection(1);
    setIndex((prev) => (prev === AGENT_MODULES.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="workflow" className="w-full">
      <div className="w-full bg-[#F3F8FF] border-y border-[#E9F1FC] px-5 sm:px-10 py-18 md:py-24">
        <div className="text-center max-w-[640px] mx-auto">
          <SectionBadge label="MULTI-AGENT WORKFLOW" />
          <h2 className="mt-4 text-[30px] sm:text-[38px] md:text-[42px] leading-[1.15] tracking-[-0.02em] font-normal">
            <BlurWordReveal text="Six Specialist Agents" className="text-[#7E8BB3]" />
            <br />
            <BlurWordReveal text="Inside " className="text-[#7E8BB3]" delay={0.14} />
            <BlurWordReveal text="RxTruth" className="text-[#121D4D]" delay={0.22} />
          </h2>
          <p className="mt-3 text-[13px] sm:text-[14px] leading-[1.55] text-[#64748B]">
            Explore how RxTruth coordinates specialist agents across NIH RxNav,
            CMS NADAC, OpenFDA, and OpenStreetMap.
          </p>
        </div>

        {/* Carousel Card Pair */}
        <FadeSlideUp
          delay={0.15}
          className="mt-12 max-w-[820px] mx-auto flex flex-col md:flex-row gap-4 md:gap-5 items-stretch"
        >
          {/* Left Portrait + Counter */}
          <div className="w-full md:w-[225px] shrink-0 rounded-[20px] bg-white p-2.5 shadow-[0_12px_34px_rgba(18,29,77,0.05)] flex flex-col justify-between">
            <div className="rounded-[14px] overflow-hidden aspect-[4/4.6] bg-[#E2E8F0] relative">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.img
                  key={current.title}
                  src={current.image}
                  alt={current.title}
                  initial={{ opacity: 0, x: direction * 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction * -20 }}
                  transition={{ duration: 0.3, ease: EASE_SMOOTH }}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>
            </div>

            <div className="mt-2.5 px-2 py-1.5 flex items-center justify-between text-[#121D4D]">
              <motion.button
                whileTap={{ scale: 0.9 }}
                type="button"
                onClick={handlePrev}
                className="w-7 h-7 rounded-full hover:bg-[#F1F5FF] flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Previous agent module"
              >
                <ChevronLeft className="w-4 h-4 text-[#64748B]" />
              </motion.button>
              <span className="text-[12px] font-medium tabular-nums">
                {index + 1}/{AGENT_MODULES.length}
              </span>
              <motion.button
                whileTap={{ scale: 0.9 }}
                type="button"
                onClick={handleNext}
                className="w-7 h-7 rounded-full hover:bg-[#F1F5FF] flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Next agent module"
              >
                <ChevronRight className="w-4 h-4 text-[#64748B]" />
              </motion.button>
            </div>
          </div>

          {/* Right Module Description Card */}
          <div className="flex-1 rounded-[20px] bg-white p-7 sm:p-9 shadow-[0_12px_34px_rgba(18,29,77,0.05)] flex flex-col justify-between relative overflow-hidden">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current.title}
                initial={{ opacity: 0, x: direction * 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -24 }}
                transition={{ duration: 0.32, ease: EASE_SMOOTH }}
                className="flex flex-col justify-between h-full"
              >
                <div>
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-[#EFF5FF] text-[#3F7BFF] px-3 py-1 text-[10.5px] font-semibold">
                    <Cpu className="w-3 h-3" />
                    <span>Specialist Agent {index + 1}</span>
                  </div>

                  <p className="mt-5 text-[15px] sm:text-[16px] leading-[1.68] text-[#1E293B] font-normal">
                    {current.summary}
                  </p>
                </div>

                <div className="mt-7 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center text-[11px] font-bold ${current.avatarBg}`}
                    >
                      {current.initials}
                    </div>
                    <div>
                      <div className="text-[13px] font-semibold text-[#121D4D]">
                        {current.title}
                      </div>
                      <div className="text-[11px] text-[#64748B]">{current.source}</div>
                    </div>
                  </div>

                  <svg
                    viewBox="0 0 36 28"
                    className="w-7 h-7 text-[#93C5FD]"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M14.5 0C6.5 0 0 6.5 0 14.5V28h14V14H7c0-4 3-7 7.5-7V0zm21.5 0c-8 0-14.5 6.5-14.5 14.5V28h14V14h-7c0-4 3-7 7.5-7V0z" />
                  </svg>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </FadeSlideUp>
      </div>
    </section>
  );
}
