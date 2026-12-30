import React, { useState } from 'react';
import { Cpu, ArrowRight, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { MedSyncSwirl, PillCTA } from './MedSyncIcons';
import { BlurWordReveal, FadeSlideUp, EASE_SMOOTH } from './MotionPrimitives';

export default function CtaAndFooterSection({ onOpenModal }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <>
      {/* Bottom CTA Banner */}
      <section className="w-full pb-10">
        <FadeSlideUp className="relative overflow-hidden w-full min-h-[380px] sm:min-h-[430px] flex items-center justify-center text-center px-6 py-16">
          <img
            src="/images/cta-women.jpg"
            alt="Patients reviewing prescription details with RxTruth"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(28,24,14,0.38) 0%, rgba(28,24,14,0.52) 100%)',
            }}
          />

          <div className="relative z-10 max-w-[680px] mx-auto">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/20 backdrop-blur-md border border-white/25 px-3.5 py-1.5 text-[11px] text-white">
              <Cpu className="w-3.5 h-3.5 text-[#FDE68A]" />
              <span className="font-semibold">RxTruth</span>
              <span className="text-white/90">Open Agentic Web</span>
            </div>

            <h2 className="mt-5 text-[30px] sm:text-[40px] md:text-[46px] leading-[1.12] tracking-[-0.02em] font-normal text-white">
              <BlurWordReveal text="An Open Agentic Web for" />
              <br />
              <BlurWordReveal text="Safer Prescription Decisions" delay={0.14} />
            </h2>

            <p className="mt-4 max-w-[460px] mx-auto text-[13px] sm:text-[14px] leading-[1.55] text-white/85">
              Decode medicines with NIH RxNav, screen interactions and NTI alerts,
              compare CMS NADAC pricing, and find pharmacies via OpenStreetMap.
            </p>

            <div className="mt-7">
              <PillCTA
                label="Analyze a Prescription"
                variant="white"
                onClick={() => onOpenModal('Analyze a Prescription with RxTruth')}
              />
            </div>
          </div>
        </FadeSlideUp>
      </section>

      {/* Footer */}
      <footer className="bg-white pt-12 pb-0 overflow-hidden">
        <div className="max-w-[1260px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Updates & Socials */}
            <div className="lg:col-span-4 max-w-[310px]">
              <a href="#home" className="inline-flex items-center gap-2.5">
                <MedSyncSwirl className="w-7 h-7" />
                <span className="text-[19px] font-semibold tracking-[-0.01em]">
                  <span className="text-[#7E8BB3]">Rx</span>
                  <span className="text-[#121D4D]">Truth</span>
                </span>
              </a>

              <p className="mt-5 text-[12.5px] leading-[1.55] text-[#64748B]">
                Stay updated on RxTruth multi-agent capabilities and open clinical
                data integrations.
              </p>

              <form
                onSubmit={handleSubscribe}
                className="mt-4 flex items-center rounded-full bg-[#F8FAFF] border border-[#E6EEF9] p-1 pl-4 shadow-2xs"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (subscribed) setSubscribed(false);
                  }}
                  placeholder="Your email"
                  className="w-full bg-transparent text-[12.5px] text-[#121D4D] placeholder:text-[#94A3B8] focus:outline-none"
                />
                <motion.button
                  whileTap={{ scale: 0.96 }}
                  type="submit"
                  className="group shrink-0 inline-flex items-center gap-2 rounded-full medsync-btn-gradient text-white pl-4 pr-1.5 py-1.5 text-[12px] font-medium cursor-pointer"
                >
                  <span>Subscribe</span>
                  <span className="w-6 h-6 rounded-full bg-white text-[#6FA5FF] flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                    <ArrowRight className="w-3 h-3" strokeWidth={2.3} />
                  </span>
                </motion.button>
              </form>

              {subscribed && (
                <div className="mt-2.5 flex items-center gap-1.5 text-[11.5px] text-[#16A34A] font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Subscribed for RxTruth updates.</span>
                </div>
              )}

              <div className="mt-5 flex items-center gap-2.5">
                {[
                  { name: 'LinkedIn', label: 'in' },
                  { name: 'X', label: '𝕏' },
                  { name: 'GitHub', label: 'GH' },
                  { name: 'Docs', label: '⌘' },
                ].map((social) => (
                  <a
                    key={social.name}
                    href="#home"
                    aria-label={social.name}
                    className="w-8 h-8 rounded-lg bg-[#F5F8FF] border border-[#EBF1FC] text-[#7CAEFF] hover:bg-[#E8F0FF] flex items-center justify-center text-[11px] font-bold transition-colors"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            </div>

            {/* Right 4 Columns */}
            <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
              <div>
                <h4 className="text-[12.5px] font-semibold text-[#121D4D]">
                  Capabilities
                </h4>
                <ul className="mt-4 space-y-2.5 text-[12px] text-[#64748B]">
                  <li><a href="#benefits" className="hover:text-[#121D4D]">Prescription Decoder</a></li>
                  <li><a href="#benefits" className="hover:text-[#121D4D]">Drug Safety Check</a></li>
                  <li><a href="#why-choose-us" className="hover:text-[#121D4D]">Price Comparison</a></li>
                  <li><a href="#why-choose-us" className="hover:text-[#121D4D]">Pharmacy Discovery</a></li>
                </ul>
              </div>

              <div>
                <h4 className="text-[12.5px] font-semibold text-[#121D4D]">
                  Data Sources
                </h4>
                <ul className="mt-4 space-y-2.5 text-[12px] text-[#64748B]">
                  <li><a href="#sources" className="hover:text-[#121D4D]">NIH RxNav</a></li>
                  <li><a href="#sources" className="hover:text-[#121D4D]">CMS NADAC</a></li>
                  <li><a href="#sources" className="hover:text-[#121D4D]">OpenFDA</a></li>
                  <li><a href="#sources" className="hover:text-[#121D4D]">OpenStreetMap</a></li>
                </ul>
              </div>

              <div>
                <h4 className="text-[12.5px] font-semibold text-[#121D4D]">
                  Architecture
                </h4>
                <ul className="mt-4 space-y-2.5 text-[12px] text-[#64748B]">
                  <li><a href="#workflow" className="hover:text-[#121D4D]">Multi-Agent AI</a></li>
                  <li><a href="#integrations" className="hover:text-[#121D4D]">Open Ecosystem</a></li>
                  <li><a href="#pricing" className="hover:text-[#121D4D]">Core Modules</a></li>
                </ul>
              </div>

              <div>
                <h4 className="text-[12.5px] font-semibold text-[#121D4D]">
                  Resources
                </h4>
                <ul className="mt-4 space-y-2.5 text-[12px] text-[#64748B]">
                  <li><a href="#faq" className="hover:text-[#121D4D]">FAQ</a></li>
                  <li><a href="#home" className="hover:text-[#121D4D]">Overview</a></li>
                  <li><a href="#benefits" className="hover:text-[#121D4D]">Safety Standards</a></li>
                </ul>
              </div>
            </div>
          </div>

          {/* Giant Bottom Wordmark with Smooth Reveal */}
          <motion.div
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: EASE_SMOOTH }}
            className="mt-10 md:mt-14 select-none text-center overflow-hidden"
          >
            <div className="text-[20vw] sm:text-[18.5vw] lg:text-[230px] leading-[0.82] font-medium tracking-[-0.04em] medsync-wordmark-gradient -mb-3 sm:-mb-5">
              RxTruth
            </div>
          </motion.div>
        </div>
      </footer>
    </>
  );
}
