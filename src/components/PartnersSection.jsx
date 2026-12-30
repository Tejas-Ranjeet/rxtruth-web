import React from 'react';
import { SectionBadge } from './MedSyncIcons';
import { BlurWordReveal } from './MotionPrimitives';

const MARQUEE_ITEMS = [
  {
    type: 'photo-tile',
    photo: '/images/step2-women.jpg',
    tileBg: 'bg-[#73D4C3]',
    tileContent: (
      <div className="text-center leading-tight text-white">
        <div className="text-[14px] font-semibold">NIH</div>
        <div className="text-[11px] opacity-90">RxNav</div>
      </div>
    ),
  },
  {
    type: 'logo',
    bg: 'bg-[#F3F6FD]',
    content: (
      <div className="text-center leading-tight">
        <span className="text-[16px] font-bold tracking-tight text-[#1E3A8A]">
          CMS NADAC
        </span>
        <div className="text-[8px] text-[#64748B] uppercase mt-0.5">
          Pricing Data
        </div>
      </div>
    ),
  },
  {
    type: 'photo-tile-top',
    photo: '/images/hero.jpg',
    tileBg: 'bg-[#D796FF]',
    tileContent: (
      <span className="text-[15px] font-semibold tracking-tight text-white text-center leading-tight">
        OpenFDA
      </span>
    ),
  },
  {
    type: 'logo',
    bg: 'bg-[#F3F6FD]',
    content: (
      <div className="text-center leading-tight">
        <span className="text-[14px] font-bold tracking-[0.02em] text-[#059669]">
          OpenStreetMap
        </span>
        <div className="text-[8px] text-[#64748B] uppercase mt-0.5">
          Pharmacy Map
        </div>
      </div>
    ),
  },
  {
    type: 'photo-tile',
    photo: '/images/step1-man.jpg',
    tileBg: 'bg-[#7FA8F8]',
    tileContent: (
      <span className="text-[15px] font-bold tracking-tight text-white text-center leading-tight">
        NTI
        <br />
        Alerts
      </span>
    ),
  },
  {
    type: 'logo',
    bg: 'bg-[#F3F6FD]',
    content: (
      <div className="text-center leading-tight">
        <span className="text-[15px] font-bold tracking-tight text-[#0284C7]">
          Multi-Agent
        </span>
        <div className="text-[8px] text-[#64748B] uppercase mt-0.5">
          AI Core
        </div>
      </div>
    ),
  },
  {
    type: 'photo-tile-top',
    photo: '/images/testimonial-woman.jpg',
    tileBg: 'bg-[#73D4C3]',
    tileContent: (
      <span className="px-2.5 py-1 rounded-full border border-white/80 text-[12px] font-medium text-white">
        RxNorm
      </span>
    ),
  },
  {
    type: 'logo',
    bg: 'bg-[#F3F6FD]',
    content: (
      <div className="text-center leading-none">
        <span className="text-[15px] font-bold text-[#0EA5E9]">FDA</span>
        <div className="text-[8px] text-[#64748B] tracking-wider uppercase mt-0.5">
          Recalls
        </div>
      </div>
    ),
  },
];

const TICKER_ITEMS = [
  'PRESCRIPTION DECODER',
  'DRUG SAFETY CHECK',
  'CMS NADAC PRICING',
  'PHARMACY DISCOVERY',
  'FDA SAFETY INFO',
];

export default function PartnersSection() {
  return (
    <section id="sources" className="py-20 md:py-24 bg-white overflow-hidden">
      <div className="text-center max-w-[620px] mx-auto px-6">
        <SectionBadge label="OPEN DATA SOURCES" />
        <h2 className="mt-4 text-[30px] sm:text-[38px] md:text-[42px] leading-[1.15] tracking-[-0.02em] font-normal">
          <BlurWordReveal text="Grounded In" className="text-[#7E8BB3]" />{' '}
          <BlurWordReveal text="Open" className="text-[#121D4D]" delay={0.12} />
          <br />
          <BlurWordReveal text="Public Clinical Datasets" className="text-[#121D4D]" delay={0.2} />
        </h2>
        <p className="mt-3 text-[13px] sm:text-[14px] leading-[1.55] text-[#64748B]">
          RxTruth queries authoritative open datasets including NIH RxNav, CMS NADAC,
          OpenFDA, and OpenStreetMap.
        </p>
      </div>

      {/* Staggered Photo & Open Dataset Marquee */}
      <div className="mt-14 relative overflow-hidden py-6">
        <div className="animate-marquee-slow items-center gap-6 px-3">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => {
            if (item.type === 'logo') {
              return (
                <div
                  key={idx}
                  className={`w-[130px] h-[125px] rounded-[16px] ${item.bg} flex items-center justify-center shrink-0 shadow-[0_6px_20px_rgba(18,29,77,0.03)] px-2`}
                >
                  {item.content}
                </div>
              );
            }

            const isTop = item.type === 'photo-tile-top';
            return (
              <div
                key={idx}
                className="relative w-[220px] h-[195px] shrink-0 flex items-center"
              >
                <div className="w-[165px] h-[165px] rounded-[16px] overflow-hidden shadow-md bg-[#E2E8F0]">
                  <img
                    src={item.photo}
                    alt="RxTruth clinical data workflow"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div
                  className={`absolute right-0 ${
                    isTop ? 'top-0' : 'bottom-0'
                  } w-[108px] h-[108px] rounded-[16px] ${
                    item.tileBg
                  } shadow-lg flex items-center justify-center p-2`}
                >
                  {item.tileContent}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Large Light-Blue Feature Ticker */}
      <div className="mt-12 border-y border-[#F1F5FF] py-5 overflow-hidden">
        <div className="animate-ticker items-center gap-10">
          {[...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS].map((label, idx) => (
            <div key={idx} className="flex items-center gap-10 shrink-0">
              <span className="text-[20px] sm:text-[24px] font-light tracking-[0.04em] text-[#A8C6FA] uppercase whitespace-nowrap">
                {label}
              </span>
              <span className="text-[20px] font-light text-[#DCE8FF]">/</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
