import React, { useState } from 'react';
import { User, Mail, Lock, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { MedSyncSwirl } from './MedSyncIcons';
import { EASE_SMOOTH } from './MotionPrimitives';

export default function AuthPage({ initialMode = 'signup', onBack }) {
  const [isSignUp, setIsSignUp] = useState(initialMode !== 'signin');
  const [formState, setFormState] = useState({ name: '', email: '', password: '' });
  const [submittedMsg, setSubmittedMsg] = useState('');

  const handleSubmit = (e, mode) => {
    e.preventDefault();
    const displayUser =
      (mode === 'signup' ? formState.name : '') || formState.email || 'RxTruth Member';
    localStorage.setItem('rxtruth_user', displayUser);
    setSubmittedMsg(
      mode === 'signup'
        ? `Account created for ${displayUser}! Opening RxTruth Workspace...`
        : `Signed in as ${displayUser}. Opening RxTruth Workspace...`
    );
    setTimeout(() => {
      window.location.href = '/workspace/app.html';
    }, 450);
  };

  return (
    <div className="min-h-screen w-full bg-[#F5F9FF] relative overflow-hidden flex items-center justify-center p-4 sm:p-8">
      {/* Back to Home Button */}
      {onBack && (
        <button
          type="button"
          onClick={onBack}
          className="fixed top-5 left-5 z-40 inline-flex items-center gap-2 rounded-full bg-white/95 backdrop-blur-md border border-[#E5ECF6] px-4 py-2 text-[12.5px] font-medium text-[#121D4D] shadow-[0_4px_14px_rgba(18,29,77,0.05)] hover:border-[#A3C8FF] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5 text-[#6FA5FF]" />
          <span>Back to RxTruth</span>
        </button>
      )}

      {/* Soft Periwinkle-to-Navy Background Shapes matching Homepage Theme */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-20 w-[260px] h-[260px] sm:w-[330px] sm:h-[330px] rounded-full opacity-55"
        style={{
          background: 'linear-gradient(135deg, #DCE5F5 0%, #B8C6E3 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -right-12 w-0 h-0 border-l-[180px] border-l-transparent border-t-[180px] border-t-[#DCE5F5] sm:border-l-[240px] sm:border-t-[240px] rotate-12 opacity-80"
      />

      {/* Main Card */}
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.45, ease: EASE_SMOOTH }}
        className="relative z-10 w-full max-w-[920px] min-h-[550px] rounded-[24px] bg-white border border-[#E6EEF9] shadow-[0_24px_64px_rgba(18,29,77,0.1)] overflow-hidden flex flex-col md:block"
      >
        {/* Desktop Sliding Forms Container */}
        <div className="relative w-full h-full min-h-[550px] hidden md:block">
          {/* Sign In Form (Left side, visible when !isSignUp) */}
          <div
            className={`absolute top-0 left-0 w-[62%] h-full flex flex-col items-center justify-center px-12 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isSignUp
                ? 'opacity-0 pointer-events-none translate-x-10'
                : 'opacity-100 z-20 translate-x-0'
            }`}
          >
            <h1 className="text-[32px] font-normal tracking-[-0.02em]">
              <span className="text-[#7E8BB3]">Sign in to </span>
              <span className="text-[#121D4D]">RxTruth</span>
            </h1>

            <div className="mt-5 flex items-center gap-3">
              {['f', 'G+', 'in'].map((icon) => (
                <button
                  key={icon}
                  type="button"
                  className="w-10 h-10 rounded-full border border-[#E5ECF6] text-[#475569] text-[13px] font-semibold hover:border-[#8AB9FF] hover:text-[#6FA5FF] hover:bg-[#F5F9FF] transition-colors flex items-center justify-center cursor-pointer"
                >
                  {icon}
                </button>
              ))}
            </div>

            <p className="mt-5 text-[12px] text-[#7E8BB3]">
              or use your email account:
            </p>

            <form
              onSubmit={(e) => handleSubmit(e, 'signin')}
              className="mt-4 w-full max-w-[330px] space-y-3"
            >
              <div className="flex items-center gap-3 bg-[#F7FAFF] border border-[#EBF2FC] px-4 py-3 rounded-[12px] focus-within:border-[#8AB9FF] transition-colors">
                <Mail className="w-4 h-4 text-[#7E8BB3] shrink-0" />
                <input
                  type="email"
                  required
                  value={formState.email}
                  onChange={(e) =>
                    setFormState({ ...formState, email: e.target.value })
                  }
                  placeholder="Email"
                  className="w-full bg-transparent text-[13px] text-[#121D4D] placeholder:text-[#94A3B8] focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-3 bg-[#F7FAFF] border border-[#EBF2FC] px-4 py-3 rounded-[12px] focus-within:border-[#8AB9FF] transition-colors">
                <Lock className="w-4 h-4 text-[#7E8BB3] shrink-0" />
                <input
                  type="password"
                  required
                  value={formState.password}
                  onChange={(e) =>
                    setFormState({ ...formState, password: e.target.value })
                  }
                  placeholder="Password"
                  className="w-full bg-transparent text-[13px] text-[#121D4D] placeholder:text-[#94A3B8] focus:outline-none"
                />
              </div>

              <div className="text-center pt-1">
                <button
                  type="button"
                  className="text-[12px] text-[#7E8BB3] hover:text-[#6FA5FF] border-b border-transparent hover:border-[#6FA5FF] transition-colors cursor-pointer"
                >
                  Forgot your password?
                </button>
              </div>

              <div className="pt-3 text-center">
                <button
                  type="submit"
                  className="rounded-full text-white text-[12px] font-semibold tracking-[0.08em] uppercase px-14 py-3.5 shadow-[0_8px_22px_rgba(18,29,77,0.22)] transition-all cursor-pointer active:scale-95"
                  style={{
                    background: 'linear-gradient(135deg, #7E8BB3 0%, #121D4D 100%)',
                  }}
                >
                  SIGN IN
                </button>
              </div>
            </form>
          </div>

          {/* Sign Up Form (Right side, visible when isSignUp) */}
          <div
            className={`absolute top-0 right-0 w-[62%] h-full flex flex-col items-center justify-center px-12 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isSignUp
                ? 'opacity-100 z-20 translate-x-0'
                : 'opacity-0 pointer-events-none -translate-x-10'
            }`}
          >
            <h1 className="text-[32px] font-normal tracking-[-0.02em]">
              <span className="text-[#7E8BB3]">Create </span>
              <span className="text-[#121D4D]">Account</span>
            </h1>

            <div className="mt-5 flex items-center gap-3">
              {['f', 'G+', 'in'].map((icon) => (
                <button
                  key={icon}
                  type="button"
                  className="w-10 h-10 rounded-full border border-[#E5ECF6] text-[#475569] text-[13px] font-semibold hover:border-[#8AB9FF] hover:text-[#6FA5FF] hover:bg-[#F5F9FF] transition-colors flex items-center justify-center cursor-pointer"
                >
                  {icon}
                </button>
              ))}
            </div>

            <p className="mt-5 text-[12px] text-[#7E8BB3]">
              or use your email for registration:
            </p>

            <form
              onSubmit={(e) => handleSubmit(e, 'signup')}
              className="mt-4 w-full max-w-[330px] space-y-3"
            >
              <div className="flex items-center gap-3 bg-[#F7FAFF] border border-[#EBF2FC] px-4 py-3 rounded-[12px] focus-within:border-[#8AB9FF] transition-colors">
                <User className="w-4 h-4 text-[#7E8BB3] shrink-0" />
                <input
                  type="text"
                  required
                  value={formState.name}
                  onChange={(e) =>
                    setFormState({ ...formState, name: e.target.value })
                  }
                  placeholder="Name"
                  className="w-full bg-transparent text-[13px] text-[#121D4D] placeholder:text-[#94A3B8] focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-3 bg-[#F7FAFF] border border-[#EBF2FC] px-4 py-3 rounded-[12px] focus-within:border-[#8AB9FF] transition-colors">
                <Mail className="w-4 h-4 text-[#7E8BB3] shrink-0" />
                <input
                  type="email"
                  required
                  value={formState.email}
                  onChange={(e) =>
                    setFormState({ ...formState, email: e.target.value })
                  }
                  placeholder="Email"
                  className="w-full bg-transparent text-[13px] text-[#121D4D] placeholder:text-[#94A3B8] focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-3 bg-[#F7FAFF] border border-[#EBF2FC] px-4 py-3 rounded-[12px] focus-within:border-[#8AB9FF] transition-colors">
                <Lock className="w-4 h-4 text-[#7E8BB3] shrink-0" />
                <input
                  type="password"
                  required
                  value={formState.password}
                  onChange={(e) =>
                    setFormState({ ...formState, password: e.target.value })
                  }
                  placeholder="Password"
                  className="w-full bg-transparent text-[13px] text-[#121D4D] placeholder:text-[#94A3B8] focus:outline-none"
                />
              </div>

              <div className="pt-4 text-center">
                <button
                  type="submit"
                  className="rounded-full text-white text-[12px] font-semibold tracking-[0.08em] uppercase px-14 py-3.5 shadow-[0_8px_22px_rgba(18,29,77,0.22)] transition-all cursor-pointer active:scale-95"
                  style={{
                    background: 'linear-gradient(135deg, #7E8BB3 0%, #121D4D 100%)',
                  }}
                >
                  SIGN UP
                </button>
              </div>
            </form>
          </div>

          {/* Sliding Periwinkle-to-Navy Overlay Panel */}
          <div
            className={`absolute top-0 left-0 w-[38%] h-full z-30 overflow-hidden transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isSignUp ? 'translate-x-0' : 'translate-x-[163.15%]'
            }`}
            style={{
              background:
                'linear-gradient(145deg, #7E8BB3 0%, #3E4D7C 52%, #121D4D 100%)',
            }}
          >
            {/* Subtle geometric shapes */}
            <div className="absolute top-12 right-12 w-7 h-7 bg-white/10 rotate-45 pointer-events-none" />
            <div className="absolute bottom-14 right-14 w-5 h-5 bg-[#7BE3CA]/20 rotate-12 pointer-events-none" />
            <div className="absolute top-1/2 -left-8 w-24 h-24 rounded-full bg-[#8AB9FF]/10 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-36 h-36 rounded-tr-full bg-white/5 pointer-events-none" />

            {/* Top-left RxTruth Brand Mark */}
            <div className="absolute top-6 left-6 flex items-center gap-2 text-white">
              <span className="w-7 h-7 rounded-[8px] border border-white/40 bg-white/10 flex items-center justify-center">
                <MedSyncSwirl className="w-4 h-4 text-[#B7D4FF]" />
              </span>
              <span className="text-[14px] font-medium tracking-wide">RxTruth</span>
            </div>

            {/* Overlay Text Content */}
            <div className="h-full flex flex-col items-center justify-center text-center px-8 text-white">
              <AnimatePresence mode="wait">
                {isSignUp ? (
                  <motion.div
                    key="overlay-signin"
                    initial={{ opacity: 0, x: -18 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 18 }}
                    transition={{ duration: 0.35, ease: EASE_SMOOTH }}
                  >
                    <h2 className="text-[30px] font-semibold tracking-[-0.02em]">
                      Welcome Back!
                    </h2>
                    <p className="mt-3 text-[13px] leading-[1.6] text-white/85 max-w-[230px] mx-auto">
                      To keep connected with us please login with your personal info
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedMsg('');
                        setIsSignUp(false);
                      }}
                      className="mt-8 rounded-full border border-white/80 text-white text-[11.5px] font-semibold tracking-[0.08em] uppercase px-12 py-3 hover:bg-white hover:text-[#121D4D] transition-all cursor-pointer active:scale-95"
                    >
                      SIGN IN
                    </button>
                  </motion.div>
                ) : (
                  <motion.div
                    key="overlay-signup"
                    initial={{ opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -18 }}
                    transition={{ duration: 0.35, ease: EASE_SMOOTH }}
                  >
                    <h2 className="text-[30px] font-semibold tracking-[-0.02em]">
                      Hello, Friend!
                    </h2>
                    <p className="mt-3 text-[13px] leading-[1.6] text-white/85 max-w-[230px] mx-auto">
                      Enter your personal details and start your journey with RxTruth
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedMsg('');
                        setIsSignUp(true);
                      }}
                      className="mt-8 rounded-full border border-white/80 text-white text-[11.5px] font-semibold tracking-[0.08em] uppercase px-12 py-3 hover:bg-white hover:text-[#121D4D] transition-all cursor-pointer active:scale-95"
                    >
                      SIGN UP
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Mobile Responsive Layout */}
        <div className="md:hidden flex flex-col">
          <div
            className="px-6 py-8 text-center text-white"
            style={{
              background:
                'linear-gradient(145deg, #7E8BB3 0%, #3E4D7C 52%, #121D4D 100%)',
            }}
          >
            <div className="flex items-center justify-center gap-2 mb-4">
              <MedSyncSwirl className="w-5 h-5 text-white" />
              <span className="text-[15px] font-medium">RxTruth</span>
            </div>
            <h2 className="text-[24px] font-semibold">
              {isSignUp ? 'Welcome Back!' : 'Hello, Friend!'}
            </h2>
            <p className="mt-2 text-[12.5px] text-white/90">
              {isSignUp
                ? 'To keep connected with us please login with your personal info'
                : 'Enter your personal details and start your journey with RxTruth'}
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmittedMsg('');
                setIsSignUp(!isSignUp);
              }}
              className="mt-5 rounded-full border border-white/85 px-8 py-2 text-[11px] font-semibold tracking-[0.08em] uppercase cursor-pointer"
            >
              {isSignUp ? 'SIGN IN' : 'SIGN UP'}
            </button>
          </div>

          <div className="p-7 flex flex-col items-center">
            <h1 className="text-[26px] font-normal text-[#121D4D]">
              {isSignUp ? 'Create Account' : 'Sign in to RxTruth'}
            </h1>
            <form
              onSubmit={(e) => handleSubmit(e, isSignUp ? 'signup' : 'signin')}
              className="mt-5 w-full max-w-[320px] space-y-3"
            >
              {isSignUp && (
                <div className="flex items-center gap-3 bg-[#F7FAFF] border border-[#EBF2FC] px-4 py-3 rounded-[12px]">
                  <User className="w-4 h-4 text-[#7E8BB3]" />
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) =>
                      setFormState({ ...formState, name: e.target.value })
                    }
                    placeholder="Name"
                    className="w-full bg-transparent text-[13px] text-[#121D4D] focus:outline-none"
                  />
                </div>
              )}
              <div className="flex items-center gap-3 bg-[#F7FAFF] border border-[#EBF2FC] px-4 py-3 rounded-[12px]">
                <Mail className="w-4 h-4 text-[#7E8BB3]" />
                <input
                  type="email"
                  required
                  value={formState.email}
                  onChange={(e) =>
                    setFormState({ ...formState, email: e.target.value })
                  }
                  placeholder="Email"
                  className="w-full bg-transparent text-[13px] text-[#121D4D] focus:outline-none"
                />
              </div>
              <div className="flex items-center gap-3 bg-[#F7FAFF] border border-[#EBF2FC] px-4 py-3 rounded-[12px]">
                <Lock className="w-4 h-4 text-[#7E8BB3]" />
                <input
                  type="password"
                  required
                  value={formState.password}
                  onChange={(e) =>
                    setFormState({ ...formState, password: e.target.value })
                  }
                  placeholder="Password"
                  className="w-full bg-transparent text-[13px] text-[#121D4D] focus:outline-none"
                />
              </div>
              <div className="pt-2 text-center">
                <button
                  type="submit"
                  className="w-full rounded-full text-white text-[12px] font-semibold tracking-[0.08em] uppercase py-3 shadow-[0_8px_20px_rgba(18,29,77,0.22)] cursor-pointer"
                  style={{
                    background: 'linear-gradient(135deg, #7E8BB3 0%, #121D4D 100%)',
                  }}
                >
                  {isSignUp ? 'SIGN UP' : 'SIGN IN'}
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Submission Toast */}
        <AnimatePresence>
          {submittedMsg && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 rounded-full bg-[#121D4D] text-white px-5 py-2.5 text-[12.5px] font-medium shadow-xl flex items-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4 text-[#7BE3CA]" />
              <span>{submittedMsg}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
