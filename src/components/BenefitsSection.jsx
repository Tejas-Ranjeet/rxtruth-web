import React from 'react';
import {
  ClipboardList,
  AlertTriangle,
  Cpu,
  ShieldCheck,
  Zap,
  Activity,
  ArrowLeftRight,
  Check,
  Pill,
  MapPin,
  DollarSign,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { MedSyncSwirl, SectionBadge, PillCTA } from './MedSyncIcons';
import { BlurWordReveal, FadeSlideUp, FloatingCard } from './MotionPrimitives';

export default function BenefitsSection({ onSeeHow }) {
  return (
    <section id="benefits" className="w-full">
      <div className="w-full bg-[#F5F9FF] border-y border-[#EBF2FC] px-5 sm:px-10 lg:px-16 py-16 md:py-20">
        {/* Top Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <SectionBadge label="CORE CAPABILITIES" />
            <h2 className="mt-4 text-[30px] sm:text-[38px] lg:text-[42px] leading-[1.15] tracking-[-0.02em] font-normal">
              <BlurWordReveal text="Open Agentic Intelligence" className="text-[#7E8BB3]" />
              <br />
              <BlurWordReveal text="For Every Prescription" className="text-[#121D4D]" delay={0.18} />
            </h2>
          </div>
          <FadeSlideUp delay={0.2} className="shrink-0">
            <PillCTA label="See How it Works" variant="blue" href="#why-choose-us" onClick={onSeeHow} />
          </FadeSlideUp>
        </div>

        {/* 2x2 Bento Grid with Central Orb */}
        <div className="relative mt-11 grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-5">
          {/* Central Floating RxTruth Orb */}
          <motion.div
            initial={{ opacity: 0, scale: 0.55 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ type: 'spring', stiffness: 220, damping: 20, delay: 0.25 }}
            className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-[104px] h-[104px] rounded-full bg-[#F5F9FF] p-2.5 shadow-[0_8px_30px_rgba(63,123,255,0.18)] items-center justify-center"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
              className="w-full h-full rounded-full medsync-orb-gradient flex items-center justify-center shadow-[inset_0_2px_8px_rgba(255,255,255,0.45)]"
            >
              <MedSyncSwirl className="w-11 h-11 text-white" />
            </motion.div>
          </motion.div>

          {/* Card 1: Prescription Decoder */}
          <FadeSlideUp
            delay={0.05}
            className="relative overflow-hidden rounded-[22px] bg-gradient-to-b from-[#EDF4FF] to-[#F9FBFF] border border-white p-7 lg:p-8 flex flex-col justify-between min-h-[340px] shadow-[0_6px_28px_rgba(18,29,77,0.03)]"
          >
            <div>
              <div className="flex items-center gap-2 text-[#121D4D]">
                <ClipboardList className="w-4 h-4 text-[#7CAEFF]" />
                <h3 className="text-[15.5px] font-medium tracking-[-0.01em]">
                  Prescription Decoder
                </h3>
              </div>
              <p className="mt-1.5 text-[12.5px] text-[#7E8BB3]">
                Identifies medicines, active salts, and brands via NIH RxNav
              </p>
            </div>

            {/* Mockup Visual */}
            <div className="relative mt-7 flex items-end justify-center pt-2">
              <FloatingCard
                duration={4.5}
                offset={3.5}
                className="hidden sm:flex flex-col items-center justify-center rounded-2xl bg-white/95 border border-[#EEF2FA] px-3 py-2.5 shadow-[0_8px_20px_rgba(18,29,77,0.06)] mr-3 mb-4 text-center"
              >
                <span className="w-7 h-7 rounded-full bg-[#7BE3CA]/20 text-[#34BFA3] flex items-center justify-center mb-1.5">
                  <Activity className="w-3.5 h-3.5" />
                </span>
                <span className="text-[10px] leading-[1.25] font-medium text-[#475569]">
                  Active Salt
                  <br />
                  Mapping
                </span>
              </FloatingCard>

              {/* Center Decoded Rx Card */}
              <div className="w-full max-w-[265px] rounded-t-2xl bg-white border border-[#E9F0FA] shadow-[0_12px_32px_rgba(18,29,77,0.06)] p-4 pb-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-[#DBEAFE] text-[#1E40AF] text-[10px] font-bold flex items-center justify-center">
                      RX
                    </div>
                    <div>
                      <div className="text-[9.5px] text-[#94A3B8]">NIH RxNav</div>
                      <div className="text-[12px] font-semibold text-[#121D4D]">
                        Decoded Rx Entry
                      </div>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#ECFDF5] text-[#22C55E] px-2.5 py-1 text-[10px] font-medium">
                    Verified
                  </span>
                </div>

                {/* Salt & Brand Rows */}
                <div className="mt-4 space-y-2.5">
                  <div className="flex items-center justify-between rounded-xl bg-[#F8FAFF] px-2.5 py-2">
                    <div className="flex items-center gap-2">
                      <span className="w-4 h-4 rounded-full bg-[#3B82F6] text-white flex items-center justify-center">
                        <Check className="w-2.5 h-2.5" strokeWidth={3} />
                      </span>
                      <div>
                        <div className="text-[8.5px] text-[#94A3B8]">Active Salt</div>
                        <div className="text-[10.5px] font-medium text-[#121D4D]">
                          Metformin HCl <span className="text-[#94A3B8] font-normal">/ RxCUI</span>
                        </div>
                      </div>
                    </div>
                    <span className="w-3.5 h-2 rounded-full bg-gradient-to-r from-[#3B82F6] to-[#93C5FD] rotate-[-35deg]" />
                  </div>

                  <div className="flex items-center justify-between rounded-xl bg-[#F8FAFF] px-2.5 py-2">
                    <div className="flex items-center gap-2">
                      <span className="w-4 h-4 rounded-full bg-[#7BE3CA] text-white flex items-center justify-center">
                        <Check className="w-2.5 h-2.5" strokeWidth={3} />
                      </span>
                      <div>
                        <div className="text-[8.5px] text-[#94A3B8]">Brand / Generic</div>
                        <div className="text-[10.5px] font-medium text-[#121D4D]">
                          Glucophage <span className="text-[#94A3B8] font-normal">/ Matched</span>
                        </div>
                      </div>
                    </div>
                    <span className="w-3.5 h-2 rounded-full bg-gradient-to-r from-[#60A5FA] to-[#E2E8F0] rotate-[-35deg]" />
                  </div>
                </div>
              </div>

              <FloatingCard
                duration={5}
                offset={4}
                className="hidden sm:flex flex-col items-center justify-center rounded-2xl bg-white/95 border border-[#EEF2FA] px-3 py-2.5 shadow-[0_8px_20px_rgba(18,29,77,0.06)] ml-3 mb-14 text-center"
              >
                <span className="w-7 h-7 rounded-full bg-[#FEF3C7] text-[#F59E0B] flex items-center justify-center mb-1.5">
                  <Zap className="w-3.5 h-3.5" />
                </span>
                <span className="text-[10px] leading-[1.25] font-medium text-[#475569]">
                  Brand &amp;
                  <br />
                  Generic ID
                </span>
              </FloatingCard>
            </div>
          </FadeSlideUp>

          {/* Card 2: Drug Safety Check */}
          <FadeSlideUp
            delay={0.14}
            className="relative overflow-hidden rounded-[22px] bg-gradient-to-b from-[#EDF4FF] to-[#F9FBFF] border border-white p-7 lg:p-8 flex flex-col justify-between min-h-[340px] shadow-[0_6px_28px_rgba(18,29,77,0.03)]"
          >
            <div>
              <div className="flex items-center gap-2 text-[#121D4D]">
                <Pill className="w-4 h-4 text-[#7CAEFF]" />
                <h3 className="text-[15.5px] font-medium tracking-[-0.01em]">
                  Drug Safety Check
                </h3>
              </div>
              <p className="mt-1.5 text-[12.5px] text-[#7E8BB3]">
                Checks interactions, duplicate ingredients, and NTI-related alerts
              </p>
            </div>

            {/* Infinity Loop + Alert Card */}
            <div className="relative mt-6 h-[220px] flex items-center justify-center">
              <svg
                viewBox="0 0 380 180"
                className="w-full max-w-[360px] h-full"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M95 35 C40 35, 25 145, 95 145 C145 145, 235 35, 285 35 C355 35, 340 145, 285 145 C235 145, 145 35, 95 35 Z"
                  stroke="#CBD5E1"
                  strokeWidth="1.4"
                  strokeDasharray="4 4"
                />
              </svg>

              <FloatingCard duration={4} offset={3} className="absolute left-[14%] top-[14%] w-7 h-7 rounded-full bg-white shadow-sm flex items-center justify-center">
                <span className="w-3 h-3 rounded-full bg-[#F472B6]" />
              </FloatingCard>
              <FloatingCard duration={4.8} offset={3} className="absolute left-[6%] top-[48%] w-7 h-7 rounded-full bg-white shadow-sm flex items-center justify-center">
                <span className="w-3 h-3 rounded-full bg-[#6EE7B7]" />
              </FloatingCard>
              <FloatingCard duration={4.3} offset={3} className="absolute right-[13%] top-[13%] w-7 h-7 rounded-full bg-white shadow-sm flex items-center justify-center">
                <span className="w-3 h-3 rounded-full bg-[#C084FC]" />
              </FloatingCard>
              <FloatingCard duration={5.1} offset={3} className="absolute right-[11%] bottom-[12%] w-7 h-7 rounded-full bg-white shadow-sm flex items-center justify-center">
                <span className="w-2.5 h-4 rounded-full bg-[#38BDF8] rotate-45" />
              </FloatingCard>

              {/* Center Alert List */}
              <div className="relative z-10 w-[225px] rounded-2xl bg-white/95 backdrop-blur-md border border-[#EEF2FA] shadow-[0_14px_34px_rgba(18,29,77,0.08)] p-2.5 space-y-1.5">
                {[
                  { text: 'Drug-drug interaction', opacity: 'opacity-100' },
                  { text: 'Duplicate active ingredient', opacity: 'opacity-100' },
                  { text: 'NTI narrow index alert', opacity: 'opacity-90' },
                  { text: 'FDA recall & safety notice', opacity: 'opacity-55' },
                ].map((row) => (
                  <div
                    key={row.text}
                    className={`flex items-center gap-2 rounded-lg bg-[#F8FAFC] px-2.5 py-2 text-[10.5px] font-medium text-[#334155] ${row.opacity}`}
                  >
                    <AlertTriangle className="w-3.5 h-3.5 text-[#EF4444] shrink-0" />
                    <span>{row.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </FadeSlideUp>

          {/* Card 3: Multi-Agent AI */}
          <FadeSlideUp
            delay={0.22}
            className="relative overflow-hidden rounded-[22px] bg-gradient-to-t from-[#EDF4FF] to-[#F9FBFF] border border-white p-7 lg:p-8 flex flex-col justify-between min-h-[310px] shadow-[0_6px_28px_rgba(18,29,77,0.03)]"
          >
            <div className="relative h-[175px] flex items-center justify-center">
              <div className="relative flex items-center justify-center w-full max-w-[380px]">
                <div className="absolute w-[170px] h-[170px] -translate-x-16 rounded-full border border-dashed border-[#CBD5E1]" />
                <div className="absolute w-[170px] h-[170px] translate-x-16 rounded-full border border-dashed border-[#CBD5E1]" />

                <div className="relative z-10 flex items-center justify-between w-full px-4">
                  <div className="w-16 h-16 rounded-full bg-white p-1 shadow-md">
                    <div className="w-full h-full rounded-full bg-[#DBEAFE] flex items-center justify-center text-[10px] font-bold text-[#1E40AF] text-center leading-tight">
                      RxNav
                      <br />
                      Agent
                    </div>
                  </div>

                  <div className="w-6 h-6 rounded-full bg-white shadow-xs flex items-center justify-center text-[#94A3B8]">
                    <ArrowLeftRight className="w-3 h-3" />
                  </div>

                  <div className="w-16 h-16 rounded-full bg-white p-1 shadow-md">
                    <div className="w-full h-full rounded-full bg-[#D1FAE5] flex items-center justify-center text-[10px] font-bold text-[#065F46] text-center leading-tight">
                      Safety
                      <br />
                      Agent
                    </div>
                  </div>

                  <div className="w-6 h-6 rounded-full bg-white shadow-xs flex items-center justify-center text-[#94A3B8]">
                    <ArrowLeftRight className="w-3 h-3" />
                  </div>

                  <div className="w-16 h-16 rounded-full bg-[#3F7BFF] text-white shadow-md flex items-center justify-center text-[10px] font-bold text-center leading-tight">
                    Pricing
                    <br />
                    Agent
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4">
              <div className="flex items-center gap-2 text-[#121D4D]">
                <Cpu className="w-4 h-4 text-[#7CAEFF]" />
                <h3 className="text-[15.5px] font-medium tracking-[-0.01em]">
                  Multi-Agent AI Coordination
                </h3>
              </div>
              <p className="mt-1.5 text-[12.5px] text-[#7E8BB3]">
                Coordinates specialist agents to analyze prescription-related information
              </p>
            </div>
          </FadeSlideUp>

          {/* Card 4: Price Comparison, Pharmacy Discovery & FDA Safety */}
          <FadeSlideUp
            delay={0.3}
            className="relative overflow-hidden rounded-[22px] bg-gradient-to-t from-[#EDF4FF] to-[#F9FBFF] border border-white p-7 lg:p-8 flex flex-col justify-between min-h-[310px] shadow-[0_6px_28px_rgba(18,29,77,0.03)]"
          >
            <div className="relative h-[185px] flex flex-col justify-center gap-2.5">
              <div className="self-end w-[84%] max-w-[270px] rounded-2xl bg-white/95 border border-[#EEF2FA] px-3.5 py-2.5 shadow-[0_8px_22px_rgba(18,29,77,0.06)] flex items-center gap-3">
                <span className="w-7 h-7 rounded-full bg-[#FB923C] text-white flex items-center justify-center shrink-0">
                  <DollarSign className="w-3.5 h-3.5" />
                </span>
                <div>
                  <div className="text-[11px] font-semibold text-[#121D4D]">
                    CMS NADAC Price Comparison
                  </div>
                  <div className="text-[9.5px] text-[#64748B]">
                    Compare brand vs. generic medicine pricing
                  </div>
                </div>
              </div>

              <div className="self-center w-[84%] max-w-[270px] rounded-2xl bg-white/95 border border-[#EEF2FA] px-3.5 py-2.5 shadow-[0_8px_22px_rgba(18,29,77,0.06)] flex items-center gap-3">
                <span className="w-7 h-7 rounded-full bg-[#D896FF] text-white flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-3.5 h-3.5" />
                </span>
                <div>
                  <div className="text-[11px] font-semibold text-[#121D4D]">
                    FDA Safety Information
                  </div>
                  <div className="text-[9.5px] text-[#64748B]">
                    Surfaces relevant drug recalls &amp; safety alerts
                  </div>
                </div>
              </div>

              <div className="self-start w-[84%] max-w-[270px] rounded-2xl bg-white/95 border border-[#EEF2FA] px-3.5 py-2.5 shadow-[0_8px_22px_rgba(18,29,77,0.06)] flex items-center gap-3">
                <span className="w-7 h-7 rounded-full bg-[#6EE7B7] text-white flex items-center justify-center shrink-0">
                  <MapPin className="w-3.5 h-3.5" />
                </span>
                <div>
                  <div className="text-[11px] font-semibold text-[#121D4D]">
                    OpenStreetMap Pharmacy Finder
                  </div>
                  <div className="text-[9.5px] text-[#64748B]">
                    Discovers nearby community pharmacies
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4">
              <div className="flex items-center gap-2 text-[#121D4D]">
                <ShieldCheck className="w-4 h-4 text-[#7CAEFF]" />
                <h3 className="text-[15.5px] font-medium tracking-[-0.01em]">
                  Transparent Pricing, Recalls &amp; Pharmacies
                </h3>
              </div>
              <p className="mt-1.5 text-[12.5px] text-[#7E8BB3]">
                Open CMS NADAC pricing, FDA safety data, and OpenStreetMap discovery
              </p>
            </div>
          </FadeSlideUp>
        </div>
      </div>
    </section>
  );
}
