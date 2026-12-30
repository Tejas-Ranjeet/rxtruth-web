import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { MedSyncSwirl, SectionBadge, PillCTA } from './MedSyncIcons';
import { BlurWordReveal, FadeSlideUp, EASE_SMOOTH } from './MotionPrimitives';

const LEFT_ROWS = [
  [
    { name: 'NIH RxNav', glyph: 'Rx' },
    { name: 'RxNorm API', glyph: 'RN' },
    { name: 'Active Salt Parser', glyph: '⚗' },
    { name: 'Brand Resolver', glyph: 'Br' },
  ],
  [
    { name: 'Drug Safety Check', glyph: '⚠' },
    { name: 'Duplicate Scanner', glyph: '⧉' },
    { name: 'NTI Alert Engine', glyph: 'NTI' },
    { name: 'Interaction Graph', glyph: '❖' },
    { name: 'Dose Guard', glyph: '✓' },
  ],
  [
    { name: 'CMS NADAC', glyph: '$' },
    { name: 'Generic Index', glyph: 'G' },
    { name: 'Brand Benchmark', glyph: 'B' },
    { name: 'Unit Cost API', glyph: '¢' },
  ],
];

const RIGHT_ROWS = [
  [
    { name: 'OpenStreetMap', glyph: '⌖' },
    { name: 'Overpass API', glyph: 'OSM' },
    { name: 'Pharmacy Finder', glyph: '✚' },
    { name: 'Geo Radius', glyph: '◎' },
  ],
  [
    { name: 'OpenFDA API', glyph: 'FDA' },
    { name: 'Recall Feed', glyph: '!' },
    { name: 'Safety Notices', glyph: '⚑' },
    { name: 'Label Lookup', glyph: '▤' },
    { name: 'Adverse Events', glyph: '◈' },
  ],
  [
    { name: 'Decoder Agent', glyph: 'A1' },
    { name: 'Safety Agent', glyph: 'A2' },
    { name: 'Pricing Agent', glyph: 'A3' },
    { name: 'Orchestrator', glyph: 'AI' },
  ],
];

export default function IntegrationsSection({ onOpenModal }) {
  const [hoveredApp, setHoveredApp] = useState('CMS NADAC');

  return (
    <section id="integrations" className="py-20 md:py-28 px-6 bg-white overflow-hidden">
      <div className="max-w-[1080px] mx-auto text-center">
        <SectionBadge label="OPEN ECOSYSTEM" />
        <h2 className="mt-4 text-[30px] sm:text-[38px] md:text-[42px] leading-[1.15] tracking-[-0.02em] font-normal">
          <BlurWordReveal text="Unified Access To" className="text-[#7E8BB3]" />
          <br />
          <BlurWordReveal text="Open Clinical & Pricing Data" className="text-[#121D4D]" delay={0.14} />
        </h2>
        <p className="mt-3 max-w-[490px] mx-auto text-[13px] sm:text-[14px] leading-[1.55] text-[#64748B]">
          RxTruth connects specialist agents with NIH RxNav, CMS NADAC, OpenFDA, and
          OpenStreetMap in one transparent pipeline.
        </p>

        <FadeSlideUp delay={0.18} className="mt-7">
          <PillCTA
            label="Explore Architecture"
            variant="blue"
            onClick={() => onOpenModal('RxTruth Open Agentic Architecture')}
          />
        </FadeSlideUp>

        {/* Hub & Spoke Diagram */}
        <div className="relative mt-14 flex flex-col lg:flex-row items-center justify-center gap-6 lg:gap-4">
          <svg
            viewBox="0 0 960 220"
            className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M140 42 H360 L435 110 M110 110 H435 M140 178 H360 L435 110"
              stroke="#DCE5F5"
              strokeWidth="1.3"
              strokeDasharray="4 4"
            />
            <path
              d="M820 42 H600 L525 110 M850 110 H525 M820 178 H600 L525 110"
              stroke="#DCE5F5"
              strokeWidth="1.3"
              strokeDasharray="4 4"
            />
          </svg>

          {/* Left Grid */}
          <div className="relative z-10 flex flex-col items-center lg:items-end gap-4">
            {LEFT_ROWS.map((row, rIdx) => (
              <div key={rIdx} className="flex items-center gap-4 sm:gap-5">
                {row.map((app, cIdx) => {
                  const isActive = hoveredApp === app.name;
                  return (
                    <motion.div
                      key={app.name}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{
                        duration: 0.35,
                        delay: 0.06 * (rIdx + cIdx),
                        ease: EASE_SMOOTH,
                      }}
                      className="relative"
                    >
                      <button
                        type="button"
                        onMouseEnter={() => setHoveredApp(app.name)}
                        onClick={() => setHoveredApp(app.name)}
                        className={`w-11 h-11 sm:w-12 sm:h-12 rounded-[14px] bg-white border transition-all flex items-center justify-center text-[11px] font-bold cursor-pointer ${
                          isActive
                            ? 'border-[#8AB9FF] text-[#3F7BFF] shadow-[0_10px_24px_rgba(63,123,255,0.18)] scale-108'
                            : 'border-[#EEF2FA] text-[#64748B] shadow-[0_4px_14px_rgba(18,29,77,0.05)] hover:border-[#BFD9FF]'
                        }`}
                        aria-label={app.name}
                      >
                        {app.glyph}
                      </button>

                      <AnimatePresence>
                        {isActive && (
                          <motion.div
                            initial={{ opacity: 0, y: 6, scale: 0.94 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 4, scale: 0.94 }}
                            transition={{ duration: 0.18, ease: EASE_SMOOTH }}
                            className="absolute left-1/2 -translate-x-1/2 -bottom-11 z-30 whitespace-nowrap rounded-xl bg-white border border-[#E5ECF6] px-3.5 py-2 text-[11.5px] font-semibold text-[#121D4D] shadow-[0_10px_26px_rgba(18,29,77,0.1)] flex items-center gap-2"
                          >
                            <span>{app.name}</span>
                            <ArrowRight className="w-3 h-3 text-[#64748B]" />
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })}
              </div>
            ))}
          </div>

          {/* Center Glowing RxTruth Orb */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ type: 'spring', stiffness: 220, damping: 20 }}
            className="relative z-20 mx-4 my-4 lg:my-0 w-[92px] h-[92px] rounded-full bg-[#EFF5FF] p-2 shadow-[0_12px_36px_rgba(63,123,255,0.22)] shrink-0"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
              className="w-full h-full rounded-full medsync-orb-gradient flex items-center justify-center shadow-[inset_0_2px_10px_rgba(255,255,255,0.45)]"
            >
              <MedSyncSwirl className="w-10 h-10 text-white" />
            </motion.div>
          </motion.div>

          {/* Right Grid */}
          <div className="relative z-10 flex flex-col items-center lg:items-start gap-4">
            {RIGHT_ROWS.map((row, rIdx) => (
              <div key={rIdx} className="flex items-center gap-4 sm:gap-5">
                {row.map((app, cIdx) => {
                  const isActive = hoveredApp === app.name;
                  return (
                    <motion.div
                      key={app.name}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{
                        duration: 0.35,
                        delay: 0.06 * (rIdx + cIdx),
                        ease: EASE_SMOOTH,
                      }}
                      className="relative"
                    >
                      <button
                        type="button"
                        onMouseEnter={() => setHoveredApp(app.name)}
                        onClick={() => setHoveredApp(app.name)}
                        className={`w-11 h-11 sm:w-12 sm:h-12 rounded-[14px] bg-white border transition-all flex items-center justify-center text-[11px] font-bold cursor-pointer ${
                          isActive
                            ? 'border-[#8AB9FF] text-[#3F7BFF] shadow-[0_10px_24px_rgba(63,123,255,0.18)] scale-108'
                            : 'border-[#EEF2FA] text-[#64748B] shadow-[0_4px_14px_rgba(18,29,77,0.05)] hover:border-[#BFD9FF]'
                        }`}
                        aria-label={app.name}
                      >
                        {app.glyph}
                      </button>

                      <AnimatePresence>
                        {isActive && (
                          <motion.div
                            initial={{ opacity: 0, y: 6, scale: 0.94 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 4, scale: 0.94 }}
                            transition={{ duration: 0.18, ease: EASE_SMOOTH }}
                            className="absolute left-1/2 -translate-x-1/2 -bottom-11 z-30 whitespace-nowrap rounded-xl bg-white border border-[#E5ECF6] px-3.5 py-2 text-[11.5px] font-semibold text-[#121D4D] shadow-[0_10px_26px_rgba(18,29,77,0.1)] flex items-center gap-2"
                          >
                            <span>{app.name}</span>
                            <ArrowRight className="w-3 h-3 text-[#64748B]" />
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
