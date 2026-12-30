import React from 'react';
import { Pill, ShieldAlert, DollarSign, Check } from 'lucide-react';
import { motion } from 'framer-motion';
import { PillCTA } from './MedSyncIcons';
import { BlurWordReveal, EASE_SMOOTH } from './MotionPrimitives';

const MODULES = [
  {
    name: 'Decode & Identify',
    subtitle: 'Structured medicine & active salt identification',
    badge: 'RxNav',
    badgeSub: 'NIH Open\nClinical API',
    includeTitle: 'Decoder Includes:',
    features: [
      'Medicine & brand recognition',
      'Active salt normalization',
      'Multi-agent parsing pipeline',
    ],
    icon: Pill,
    iconBg: 'bg-[#7CAEFF]',
    checkBg: 'bg-[#DBEAFE] text-[#3B82F6]',
  },
  {
    name: 'Safety & FDA',
    subtitle: 'Interaction, duplicate & NTI screening with FDA context',
    badge: 'NTI + FDA',
    badgeSub: 'Real-Time\nSafety Checks',
    includeTitle: 'Safety Includes:',
    features: [
      'Drug interaction detection',
      'Duplicate ingredient & NTI alerts',
      'FDA recall & safety notices',
    ],
    icon: ShieldAlert,
    iconBg: 'bg-[#D896FF]',
    checkBg: 'bg-[#F3E8FF] text-[#A855F7]',
  },
  {
    name: 'Price & Pharmacy',
    subtitle: 'Transparent cost benchmarks and local pharmacy discovery',
    badge: 'NADAC',
    badgeSub: 'CMS & OSM\nOpen Data',
    includeTitle: 'Discovery Includes:',
    features: [
      'Brand vs. generic pricing',
      'CMS NADAC unit benchmarks',
      'OpenStreetMap pharmacy finder',
    ],
    icon: DollarSign,
    iconBg: 'bg-[#FCA5A5]',
    checkBg: 'bg-[#FFEDD5] text-[#F97316]',
  },
];

export default function PricingSection({ onOpenModal }) {
  return (
    <section id="pricing" className="w-full">
      <div className="w-full bg-[#F3F8FF] border-y border-[#E9F1FC] px-5 sm:px-10 py-18 md:py-24">
        <div className="text-center max-w-[560px] mx-auto">
          <h2 className="text-[32px] sm:text-[40px] md:text-[44px] leading-[1.15] tracking-[-0.02em] font-normal">
            <BlurWordReveal text="Open Agentic" className="text-[#7E8BB3]" />
            <br />
            <BlurWordReveal text="RxTruth Modules" className="text-[#121D4D]" delay={0.14} />
          </h2>
          <p className="mt-3 text-[13px] sm:text-[14px] leading-[1.55] text-[#64748B]">
            Built for transparent prescription analysis
            <br />
            powered by public clinical &amp; pricing datasets.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-5 max-w-[980px] mx-auto">
          {MODULES.map((mod, idx) => {
            const Icon = mod.icon;
            return (
              <motion.div
                key={mod.name}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.48, delay: idx * 0.1, ease: EASE_SMOOTH }}
                whileHover={{ y: -5, transition: { duration: 0.2, ease: EASE_SMOOTH } }}
                className="rounded-[22px] bg-white border border-[#EEF2FA] p-7 shadow-[0_10px_30px_rgba(18,29,77,0.04)] flex flex-col justify-between hover:shadow-[0_18px_42px_rgba(18,29,77,0.09)] transition-shadow"
              >
                <div>
                  <div
                    className={`w-8 h-8 rounded-lg ${mod.iconBg} text-white flex items-center justify-center shadow-xs`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>

                  <h3 className="mt-5 text-[18px] font-medium text-[#121D4D]">
                    {mod.name}
                  </h3>
                  <p className="mt-1.5 text-[12px] leading-[1.45] text-[#64748B] min-h-[34px]">
                    {mod.subtitle}
                  </p>

                  <div className="mt-6 pb-6 border-b border-[#F1F5F9] flex items-center gap-3">
                    <span className="text-[28px] font-normal tracking-[-0.03em] text-[#121D4D] leading-none">
                      {mod.badge}
                    </span>
                    <span className="text-[11px] leading-[1.35] text-[#64748B] whitespace-pre-line">
                      {mod.badgeSub}
                    </span>
                  </div>

                  <div className="mt-6">
                    <div className="text-[11.5px] font-semibold text-[#121D4D]">
                      {mod.includeTitle}
                    </div>
                    <ul className="mt-4 space-y-3">
                      {mod.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-center gap-2.5 text-[12px] text-[#64748B]"
                        >
                          <span
                            className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${mod.checkBg}`}
                          >
                            <Check className="w-2.5 h-2.5" strokeWidth={3} />
                          </span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8">
                  <PillCTA
                    label="Try This Module"
                    variant="outline"
                    onClick={() => onOpenModal(`Try ${mod.name}`)}
                    className="w-full"
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
