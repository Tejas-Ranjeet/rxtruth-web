import React, { useState } from 'react';
import {
  ChevronDown,
  Cpu,
  ShieldAlert,
  DollarSign,
  MapPin,
  Menu,
  X,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { MedSyncSwirl, PillCTA } from './MedSyncIcons';
import { BlurWordReveal, CountUpNumber, EASE_SMOOTH } from './MotionPrimitives';

const CAPABILITIES_MENU = [
  { label: 'Prescription Decoder (RxNav)', href: '#benefits' },
  { label: 'Drug Safety & NTI Check', href: '#why-choose-us' },
  { label: 'CMS NADAC Price Comparison', href: '#benefits' },
  { label: 'OpenStreetMap Pharmacy Finder', href: '#why-choose-us' },
];

const RESOURCES_MENU = [
  { label: 'Multi-Agent Workflow', href: '#workflow' },
  { label: 'Open Data Sources', href: '#sources' },
  { label: 'Open Ecosystem', href: '#integrations' },
  { label: 'Frequently Asked Questions', href: '#faq' },
];

const AGENT_BADGES = [
  { bg: 'bg-[#DBEAFE]', initials: 'RX', color: 'text-[#1E40AF]' },
  { bg: 'bg-[#D1FAE5]', initials: 'SF', color: 'text-[#065F46]' },
  { bg: 'bg-[#EDE9FE]', initials: 'PR', color: 'text-[#5B21B6]' },
  { bg: 'bg-[#FEF3C7]', initials: 'FD', color: 'text-[#92400E]' },
];

const HERO_TAGS_ROW_1 = ['RXNAV DECODER', 'SAFETY CHECK'];
const HERO_TAGS_ROW_2 = ['NADAC PRICING', 'FDA RECALLS'];
const HERO_TAGS_ROW_3 = ['OPENSTREETMAP', 'MULTI-AGENT AI'];

export default function HeroSection({ onOpenModal }) {
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <section id="home" className="w-full">
      <motion.div
        initial={{ opacity: 0, scale: 0.995 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: EASE_SMOOTH }}
        className="relative overflow-hidden w-full min-h-[660px] lg:min-h-[730px] flex flex-col justify-between bg-[#254454]"
      >
        {/* Background Photo */}
        <motion.img
          initial={{ scale: 1.05 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.1, ease: EASE_SMOOTH }}
          src="/images/hero.jpg"
          alt="Patient and caregiver reviewing prescription information together"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        {/* Gradient Scrim */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(16,32,42,0.64) 0%, rgba(16,32,42,0.34) 50%, rgba(16,32,42,0.16) 100%)',
          }}
        />
        <div
          className="absolute inset-x-0 top-0 h-28"
          style={{
            background:
              'linear-gradient(180deg, rgba(16,32,42,0.45) 0%, rgba(16,32,42,0) 100%)',
          }}
        />

        {/* Top Navbar */}
        <motion.header
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.12, ease: EASE_SMOOTH }}
          className="relative z-20 flex items-center justify-between px-6 md:px-12 pt-5 md:pt-6"
        >
          <a href="#home" className="flex items-center gap-2.5 text-white">
            <span className="w-8 h-8 rounded-full bg-white/95 flex items-center justify-center shadow-xs">
              <MedSyncSwirl className="w-6 h-6" />
            </span>
            <span className="text-[18px] font-semibold tracking-[-0.01em]">
              <span className="text-[#C7D9FF]">Rx</span>
              <span className="text-white">Truth</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7 text-[13px] font-medium text-white/90">
            <a href="#home" className="hover:text-white transition-colors">
              Home
            </a>

            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('capabilities')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                onClick={() =>
                  setOpenDropdown(openDropdown === 'capabilities' ? null : 'capabilities')
                }
                className="flex items-center gap-1 hover:text-white transition-colors cursor-pointer"
              >
                <span>Capabilities</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 opacity-80 transition-transform duration-200 ${
                    openDropdown === 'capabilities' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <AnimatePresence>
                {openDropdown === 'capabilities' && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 4, scale: 0.97 }}
                    transition={{ duration: 0.18, ease: EASE_SMOOTH }}
                    className="absolute left-0 top-full pt-2 w-60"
                  >
                    <div className="rounded-2xl bg-white/95 backdrop-blur-xl shadow-xl border border-white/60 p-2 text-[#121D4D]">
                      {CAPABILITIES_MENU.map((item) => (
                        <a
                          key={item.label}
                          href={item.href}
                          onClick={() => setOpenDropdown(null)}
                          className="block rounded-xl px-3.5 py-2 text-[13px] hover:bg-[#EFF5FF] transition-colors"
                        >
                          {item.label}
                        </a>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <a href="#benefits" className="hover:text-white transition-colors">
              Architecture
            </a>

            <a href="#sources" className="hover:text-white transition-colors">
              Data Sources
            </a>

            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('resources')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                onClick={() =>
                  setOpenDropdown(openDropdown === 'resources' ? null : 'resources')
                }
                className="flex items-center gap-1 hover:text-white transition-colors cursor-pointer"
              >
                <span>Resources</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 opacity-80 transition-transform duration-200 ${
                    openDropdown === 'resources' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <AnimatePresence>
                {openDropdown === 'resources' && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 4, scale: 0.97 }}
                    transition={{ duration: 0.18, ease: EASE_SMOOTH }}
                    className="absolute left-0 top-full pt-2 w-56"
                  >
                    <div className="rounded-2xl bg-white/95 backdrop-blur-xl shadow-xl border border-white/60 p-2 text-[#121D4D]">
                      {RESOURCES_MENU.map((item) => (
                        <a
                          key={item.label}
                          href={item.href}
                          onClick={() => setOpenDropdown(null)}
                          className="block rounded-xl px-3.5 py-2 text-[13px] hover:bg-[#EFF5FF] transition-colors"
                        >
                          {item.label}
                        </a>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </nav>

          {/* Right CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              type="button"
              onClick={() => onOpenModal('Try RxTruth Prescription Decoder')}
              className="hidden sm:inline-flex items-center justify-center rounded-full border border-white/65 bg-white/10 backdrop-blur-sm px-5 py-2 text-[12.5px] font-medium text-white hover:bg-white/20 transition-all cursor-pointer"
            >
              Try RxTruth
            </motion.button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden w-9 h-9 rounded-full bg-white/15 backdrop-blur-sm text-white flex items-center justify-center cursor-pointer"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </motion.header>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2, ease: EASE_SMOOTH }}
              className="relative z-30 mx-6 mt-3 rounded-2xl bg-white/95 backdrop-blur-xl p-4 text-[#121D4D] shadow-xl lg:hidden"
            >
              <div className="flex flex-col gap-2 text-[14px] font-medium">
                <a href="#home" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-xl hover:bg-[#EFF5FF]">Home</a>
                <a href="#benefits" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-xl hover:bg-[#EFF5FF]">Capabilities</a>
                <a href="#why-choose-us" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-xl hover:bg-[#EFF5FF]">Workflow</a>
                <a href="#sources" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-xl hover:bg-[#EFF5FF]">Data Sources</a>
                <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="px-3 py-2 rounded-xl hover:bg-[#EFF5FF]">FAQ</a>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenModal('Try RxTruth Prescription Decoder');
                  }}
                  className="mt-1 rounded-full medsync-btn-gradient text-white py-2.5 text-center font-medium cursor-pointer"
                >
                  Try RxTruth
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Hero Main Content */}
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-8 px-6 md:px-12 pb-10 md:pb-12 pt-20">
          {/* Left Copy */}
          <div className="max-w-[580px]">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.2, ease: EASE_SMOOTH }}
              className="inline-flex items-center gap-2 rounded-full bg-black/25 backdrop-blur-md border border-white/15 px-3.5 py-1.5 text-[11.5px] text-white/95"
            >
              <Cpu className="w-3.5 h-3.5 text-[#7AE4C7]" />
              <span className="font-semibold text-white">Open Agentic Web</span>
              <span className="text-white/85">• NIH RxNav, CMS NADAC &amp; OpenFDA</span>
            </motion.div>

            <h1 className="mt-5 text-[36px] sm:text-[46px] lg:text-[52px] font-normal leading-[1.08] tracking-[-0.025em] text-white">
              <BlurWordReveal text="An Open Agentic Web for" triggerOnMount delay={0.28} />
              <br />
              <BlurWordReveal text="Safer Prescription Decisions" triggerOnMount delay={0.44} />
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.65, ease: EASE_SMOOTH }}
              className="mt-4 max-w-[430px] text-[13.5px] sm:text-[14.5px] leading-[1.55] text-white/85 font-normal"
            >
              RxTruth coordinates specialist AI agents to decode prescriptions, screen
              interactions and NTI alerts, compare CMS NADAC pricing, and locate
              nearby pharmacies.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.45, delay: 0.8, ease: EASE_SMOOTH }}
              className="mt-7"
            >
              <PillCTA
                label="Analyze a Prescription"
                variant="white"
                onClick={() => onOpenModal('Analyze a Prescription with RxTruth')}
              />
            </motion.div>
          </div>

          {/* Right Frosted Glass Agentic Summary Card */}
          <motion.div
            initial={{ opacity: 0, y: 22, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.55, ease: EASE_SMOOTH }}
            className="self-start lg:self-end w-full max-w-[274px] rounded-[18px] bg-white/70 backdrop-blur-xl border border-white/55 p-4 shadow-[0_18px_40px_rgba(15,23,42,0.16)]"
          >
            <div className="flex items-center">
              {AGENT_BADGES.map((av, idx) => (
                <motion.div
                  key={av.initials}
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: 0.7 + idx * 0.06, ease: EASE_SMOOTH }}
                  className={`w-6 h-6 rounded-full border-2 border-white flex items-center justify-center text-[8.5px] font-bold ${av.bg} ${av.color} ${
                    idx > 0 ? '-ml-1.5' : ''
                  }`}
                >
                  {av.initials}
                </motion.div>
              ))}
            </div>

            <div className="mt-2.5 flex items-center gap-2.5">
              <span className="text-[31px] font-semibold tracking-[-0.03em] text-[#121D4D] leading-none tabular-nums">
                <CountUpNumber target={6} duration={900} />
              </span>
              <span className="text-[9px] font-semibold uppercase tracking-[0.04em] leading-[1.3] text-[#475569]">
                COORDINATED
                <br />
                SPECIALIST MODULES
              </span>
            </div>

            <div className="mt-3.5 space-y-1.5">
              {/* Row 1 */}
              <div className="flex items-center gap-1.5">
                {HERO_TAGS_ROW_1.map((tag, i) => (
                  <motion.span
                    key={tag}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.85 + i * 0.05, duration: 0.3 }}
                    className="rounded-full bg-white/90 px-2.5 py-1 text-[8.5px] font-semibold tracking-[0.04em] text-[#475569] uppercase shadow-2xs"
                  >
                    {tag}
                  </motion.span>
                ))}
                <span className="w-6 h-6 rounded-full bg-[#7BE3CA] text-white flex items-center justify-center shrink-0">
                  <ShieldAlert className="w-3 h-3" />
                </span>
              </div>

              {/* Row 2 */}
              <div className="flex items-center gap-1.5">
                <span className="rounded-full bg-white/90 px-2.5 py-1 text-[8.5px] font-semibold tracking-[0.04em] text-[#475569] uppercase shadow-2xs">
                  {HERO_TAGS_ROW_2[0]}
                </span>
                <span className="w-6 h-6 rounded-full bg-[#DC9EFF] text-white flex items-center justify-center shrink-0">
                  <DollarSign className="w-3 h-3" />
                </span>
                <span className="rounded-full bg-white/90 px-2.5 py-1 text-[8.5px] font-semibold tracking-[0.04em] text-[#475569] uppercase shadow-2xs">
                  {HERO_TAGS_ROW_2[1]}
                </span>
              </div>

              {/* Row 3 */}
              <div className="flex items-center gap-1.5">
                <span className="w-6 h-6 rounded-full bg-[#8AB9FF] text-white flex items-center justify-center shrink-0">
                  <MapPin className="w-3 h-3" />
                </span>
                {HERO_TAGS_ROW_3.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-white/90 px-2.5 py-1 text-[8.5px] font-semibold tracking-[0.04em] text-[#475569] uppercase shadow-2xs"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
