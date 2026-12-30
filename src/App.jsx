import React, { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import HeroSection from './components/HeroSection';
import IntroSection from './components/IntroSection';
import BenefitsSection from './components/BenefitsSection';
import WhyChooseUsSection from './components/WhyChooseUsSection';
import TestimonialsSection from './components/TestimonialsSection';
import PartnersSection from './components/PartnersSection';
import IntegrationsSection from './components/IntegrationsSection';
import PricingSection from './components/PricingSection';
import FaqSection from './components/FaqSection';
import CtaAndFooterSection from './components/CtaAndFooterSection';
import AuthPage from './components/AuthPage';

export default function App() {
  const [authView, setAuthView] = useState(null); // null | 'signin' | 'signup'

  useEffect(() => {
    if (authView) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      lerp: 0.065,
      wheelMultiplier: 0.65,
      smoothWheel: true,
    });

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [authView]);

  const openAuth = (context) => {
    const mode =
      typeof context === 'string' && context.toLowerCase().includes('sign in')
        ? 'signin'
        : 'signup';
    setAuthView(mode);
    window.scrollTo(0, 0);
  };

  if (authView) {
    return (
      <MotionConfig reducedMotion="user">
        <AuthPage initialMode={authView} onBack={() => setAuthView(null)} />
      </MotionConfig>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#121D4D]">
        <main>
          <HeroSection onOpenModal={openAuth} />
          <IntroSection />
          <BenefitsSection />
          <WhyChooseUsSection onOpenModal={openAuth} />
          <TestimonialsSection />
          <PartnersSection />
          <IntegrationsSection onOpenModal={openAuth} />
          <PricingSection onOpenModal={openAuth} />
          <FaqSection onOpenModal={openAuth} />
          <CtaAndFooterSection onOpenModal={openAuth} />
        </main>
      </div>
    </MotionConfig>
  );
}
