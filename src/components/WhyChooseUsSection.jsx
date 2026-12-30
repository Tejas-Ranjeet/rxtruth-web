import React, { useRef, useState } from 'react';
import { Check, ShieldCheck, DollarSign, Pill } from 'lucide-react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
  useTransform,
} from 'framer-motion';
import { SectionBadge, PillCTA } from './MedSyncIcons';
import { BlurWordReveal, FloatingCard, EASE_SMOOTH } from './MotionPrimitives';

const STEPS = [
  {
    id: 1,
    title: 'Prescription Decoder & Safety',
    description:
      'RxTruth identifies medicines, active salts, and brands using NIH RxNav while screening for critical safety risks:',
    bullets: [
      'NIH RxNav Salt & Brand Identification',
      'Drug Interaction & Duplicate Ingredient Checks',
      'Narrow Therapeutic Index (NTI) Alerts',
    ],
    checkBg: 'bg-[#A7F3D0] text-[#059669]',
    backplateBg: 'bg-[#EFF4FF]',
    image: '/images/step1-man.jpg',
    floatingBadge: {
      icon: Pill,
      iconBg: 'bg-[#7BE3CA] text-white',
      text: 'NIH RxNav\nSalt Decoding',
    },
    overlayType: 'decoder',
  },
  {
    id: 2,
    title: 'CMS NADAC Price Comparison',
    description:
      'By querying official CMS NADAC datasets, RxTruth compares brand and generic medicine pricing transparently.',
    bullets: [
      'Brand vs. Generic Cost Comparison',
      'Official CMS NADAC Unit Benchmarks',
      'FDA Safety & Recall Cross-Checks',
    ],
    checkBg: 'bg-[#E9D5FF] text-[#7E22CE]',
    backplateBg: 'bg-[#EBF9F5]',
    image: '/images/step2-women.jpg',
    floatingBadge: {
      icon: DollarSign,
      iconBg: 'bg-[#DC9EFF] text-white',
      text: 'CMS NADAC\nPrice Check',
    },
    overlayType: 'nadac',
  },
  {
    id: 3,
    title: 'Pharmacy Discovery & FDA Info',
    description:
      'Multi-agent AI coordinates nearby pharmacy discovery with OpenStreetMap alongside relevant FDA recall and safety information.',
    bullets: [
      'OpenStreetMap Nearby Pharmacy Discovery',
      'Relevant FDA Drug Recalls & Safety Info',
      'Coordinated Multi-Agent Analysis',
    ],
    checkBg: 'bg-[#FDE68A] text-[#D97706]',
    backplateBg: 'bg-[#FDF1F4]',
    image: '/images/step3-man.jpg',
    floatingBadge: {
      icon: ShieldCheck,
      iconBg: 'bg-[#FDBA74] text-white',
      text: 'FDA Safety &\nPharmacy Map',
    },
    overlayType: 'pharmacy',
  },
];

export default function WhyChooseUsSection({ onOpenModal }) {
  const containerRef = useRef(null);
  const [activeStep, setActiveStep] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const railScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (latest < 0.34) {
      if (activeStep !== 0) setActiveStep(0);
    } else if (latest < 0.68) {
      if (activeStep !== 1) setActiveStep(1);
    } else {
      if (activeStep !== 2) setActiveStep(2);
    }
  });

  const handleSelectStep = (idx) => {
    setActiveStep(idx);
    if (!containerRef.current || window.innerWidth < 1024) return;
    const rect = containerRef.current.getBoundingClientRect();
    const sectionTop = window.scrollY + rect.top;
    const scrollable = containerRef.current.offsetHeight - window.innerHeight;
    if (scrollable > 0) {
      const targetProgress = idx === 0 ? 0.05 : idx === 1 ? 0.5 : 0.92;
      window.scrollTo({
        top: sectionTop + scrollable * targetProgress,
        behavior: 'smooth',
      });
    }
  };

  const current = STEPS[activeStep];
  const BadgeIcon = current.floatingBadge.icon;

  return (
    <section
      id="why-choose-us"
      ref={containerRef}
      className="relative bg-white lg:h-[360vh]"
    >
      <div className="lg:sticky lg:top-0 lg:min-h-screen flex flex-col justify-center py-16 md:py-20 px-6">
        <div className="max-w-[1140px] w-full mx-auto">
          {/* Centered Header */}
          <div className="text-center max-w-[660px] mx-auto">
            <SectionBadge label="HOW RXTRUTH WORKS" />
            <h2 className="mt-4 text-[32px] sm:text-[40px] md:text-[44px] leading-[1.15] tracking-[-0.02em] font-normal">
              <BlurWordReveal text="Why Use" className="text-[#7E8BB3]" />{' '}
              <BlurWordReveal text="RxTruth?" className="text-[#121D4D]" delay={0.14} />
            </h2>
            <p className="mt-3 text-[13.5px] sm:text-[14.5px] leading-[1.55] text-[#64748B]">
              Specialist AI agents coordinate NIH RxNav, CMS NADAC, OpenFDA, and
              OpenStreetMap for clear, verifiable prescription insights
            </p>
          </div>

          {/* Scroll-Driven & Interactive Step Content */}
          <div className="mt-10 md:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Rail + Photo Card */}
            <div className="lg:col-span-6 flex items-center gap-5 sm:gap-8 justify-center">
              {/* Step Number Rail with Animated Scroll Fill */}
              <div className="relative flex flex-col items-center justify-between h-[360px] sm:h-[420px] py-2 select-none">
                {/* Background Track */}
                <div className="absolute top-6 bottom-6 w-px bg-[#E2E8F0]" />
                {/* Active Scroll Progress Line (desktop) */}
                <motion.div
                  style={{ scaleY: railScaleY }}
                  className="hidden lg:block absolute top-6 bottom-6 w-[2px] bg-[#7CAEFF] origin-top rounded-full"
                />

                {STEPS.map((step, idx) => {
                  const isActive = idx === activeStep;
                  const isPassed = idx <= activeStep;
                  return (
                    <motion.button
                      key={step.id}
                      whileHover={{ scale: 1.12 }}
                      whileTap={{ scale: 0.95 }}
                      type="button"
                      onClick={() => handleSelectStep(idx)}
                      className={`relative z-10 w-7 h-7 rounded-full text-[11px] font-semibold flex items-center justify-center transition-all cursor-pointer ${
                        isActive
                          ? 'bg-[#7CAEFF] text-white shadow-[0_4px_12px_rgba(124,174,255,0.45)] scale-110'
                          : isPassed
                          ? 'bg-[#BFD9FF] text-[#121D4D]'
                          : 'bg-white border border-[#CBD5E1] text-[#94A3B8] hover:border-[#7CAEFF] hover:text-[#121D4D]'
                      }`}
                      aria-label={`View step ${step.id}: ${step.title}`}
                    >
                      {step.id}
                    </motion.button>
                  );
                })}
              </div>

              {/* Photo Frame with Animated Crossfade */}
              <div className="relative w-full max-w-[350px]">
                <div
                  className={`absolute -left-4 -top-4 -bottom-4 w-[65%] rounded-[24px] transition-colors duration-500 ${current.backplateBg}`}
                />
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id}
                    initial={{ opacity: 0, y: 18, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -14, scale: 0.98 }}
                    transition={{ duration: 0.48, ease: EASE_SMOOTH }}
                    className="relative rounded-[20px] overflow-hidden shadow-[0_18px_45px_rgba(18,29,77,0.1)] aspect-[3/3.8] bg-[#E2E8F0]"
                  >
                    <img
                      src={current.image}
                      alt={current.title}
                      className="w-full h-full object-cover"
                    />

                    {/* Bottom-Left Frosted Glass Overlay per Step */}
                    {current.overlayType === 'decoder' && (
                      <div className="absolute left-3.5 right-12 bottom-3.5 space-y-2">
                        <div className="rounded-xl bg-white/80 backdrop-blur-md border border-white/60 px-3 py-2 flex items-center justify-between shadow-sm">
                          <div className="flex items-center gap-2">
                            <span className="w-4 h-4 rounded-full bg-[#3B82F6] text-white flex items-center justify-center">
                              <Check className="w-2.5 h-2.5" strokeWidth={3} />
                            </span>
                            <div>
                              <div className="text-[8.5px] text-[#475569]">NIH RxNav Match</div>
                              <div className="text-[11px] font-medium text-[#121D4D]">
                                Metformin HCl <span className="text-[9px] text-[#64748B]">• Active Salt</span>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="rounded-xl bg-white/80 backdrop-blur-md border border-white/60 px-3 py-2 flex items-center justify-between shadow-sm">
                          <div className="flex items-center gap-2">
                            <span className="w-4 h-4 rounded-full bg-[#F97316] text-white flex items-center justify-center text-[9px] font-bold">
                              !
                            </span>
                            <div>
                              <div className="text-[8.5px] text-[#475569]">Safety Screen</div>
                              <div className="text-[11px] font-medium text-[#121D4D]">
                                Interaction &amp; NTI <span className="text-[9px] text-[#64748B]">• Checked</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {current.overlayType === 'nadac' && (
                      <div className="absolute left-3.5 right-10 bottom-3.5 rounded-2xl bg-white/82 backdrop-blur-md border border-white/65 p-3 shadow-md">
                        <div className="flex items-center gap-2 mb-2.5">
                          <span className="rounded-full bg-[#DCFCE7] text-[#15803D] px-2.5 py-0.5 text-[9.5px] font-medium">
                            Generic NADAC
                          </span>
                          <span className="rounded-full bg-[#FEE2E2] text-[#B91C1C] px-2.5 py-0.5 text-[9.5px] font-medium">
                            Brand NADAC
                          </span>
                        </div>
                        <div className="grid grid-cols-5 gap-2 items-end h-14 text-center text-[8px] font-medium text-[#475569]">
                          {[
                            { top: 'Gen', bot: 'Brd', h: 28 },
                            { top: 'Gen', bot: 'Brd', h: 36 },
                            { top: 'Gen', bot: 'Brd', h: 32 },
                            { top: 'Gen', bot: 'Brd', h: 24 },
                            { top: 'Gen', bot: 'Brd', h: 34 },
                          ].map((bar, i) => (
                            <div key={i} className="flex flex-col items-center justify-end gap-0.5">
                              <span>{bar.top}</span>
                              <motion.div
                                initial={{ height: 0 }}
                                animate={{ height: bar.h }}
                                transition={{ duration: 0.45, delay: 0.1 + i * 0.06, ease: EASE_SMOOTH }}
                                className="w-1 rounded-full bg-gradient-to-b from-[#22C55E] via-[#FACC15] to-[#EF4444]"
                              />
                              <span>{bar.bot}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {current.overlayType === 'pharmacy' && (
                      <div className="absolute left-3.5 right-10 bottom-3.5 rounded-2xl bg-white/80 backdrop-blur-md border border-white/60 p-3 shadow-md space-y-2">
                        {[
                          { name: 'RxNav Salt Match', pct: '100%', w: '100%', color: 'bg-[#7CAEFF]' },
                          { name: 'FDA Recall Check', pct: 'Clear', w: '68%', color: 'bg-[#C084FC]' },
                          { name: 'OSM Pharmacies', pct: 'Nearby', w: '84%', color: 'bg-[#6EE7B7]' },
                        ].map((bar, i) => (
                          <div key={bar.name}>
                            <div className="flex justify-between text-[9px] font-medium text-[#121D4D] mb-0.5">
                              <span>{bar.name}</span>
                              <span>{bar.pct}</span>
                            </div>
                            <div className="h-2.5 w-full rounded-full bg-white/70 overflow-hidden p-0.5">
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: bar.w }}
                                transition={{ duration: 0.55, delay: 0.12 + i * 0.08, ease: EASE_SMOOTH }}
                                className={`h-full rounded-full ${bar.color}`}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>

                {/* Floating Right Badge */}
                <FloatingCard
                  duration={4.2}
                  offset={3.5}
                  className="hidden sm:flex flex-col items-center text-center rounded-2xl bg-white/95 backdrop-blur-md border border-[#EEF2FA] px-3.5 py-3 shadow-[0_12px_28px_rgba(18,29,77,0.08)] absolute -right-10 top-[34%] z-10 w-[124px]"
                >
                  <span className={`w-8 h-8 rounded-full flex items-center justify-center mb-1.5 ${current.floatingBadge.iconBg}`}>
                    <BadgeIcon className="w-4 h-4" />
                  </span>
                  <span className="text-[10px] leading-[1.3] font-medium text-[#334155] whitespace-pre-line">
                    {current.floatingBadge.text}
                  </span>
                </FloatingCard>
              </div>
            </div>

            {/* Right Copy Column with AnimatePresence */}
            <div className="lg:col-span-6 lg:pl-6 max-w-[460px] mx-auto lg:mx-0">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.45, ease: EASE_SMOOTH }}
                >
                  <h3 className="text-[28px] sm:text-[34px] font-normal tracking-[-0.02em] text-[#121D4D]">
                    {current.title}
                  </h3>
                  <p className="mt-3.5 text-[14px] leading-[1.6] text-[#64748B]">
                    {current.description}
                  </p>

                  <ul className="mt-6 space-y-3">
                    {current.bullets.map((item, idx) => (
                      <motion.li
                        key={item}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.08 + idx * 0.06, duration: 0.28, ease: EASE_SMOOTH }}
                        className="flex items-center gap-3 text-[13.5px] font-medium text-[#475569]"
                      >
                        <span className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${current.checkBg}`}>
                          <Check className="w-2.5 h-2.5" strokeWidth={3} />
                        </span>
                        <span>{item}</span>
                      </motion.li>
                    ))}
                  </ul>

                  <div className="mt-8 flex items-center gap-3">
                    <PillCTA
                      label="Explore This Module"
                      variant="outline"
                      onClick={() => onOpenModal(`Explore: ${current.title}`)}
                    />
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Step pill switcher */}
              <div className="mt-6 flex items-center gap-2">
                {STEPS.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => handleSelectStep(idx)}
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${
                      idx === activeStep ? 'w-7 bg-[#7CAEFF]' : 'w-2 bg-[#DCE5F5] hover:bg-[#B8CEFA]'
                    }`}
                    aria-label={`Select ${s.title}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
