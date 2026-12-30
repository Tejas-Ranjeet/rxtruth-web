import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { EASE_SMOOTH } from './MotionPrimitives';

export function MedSyncSwirl({ className = 'w-6 h-6', monochrome = false }) {
  const isWhite = monochrome || className.includes('text-white');
  const idSuffix = isWhite ? 'mono' : 'brand';

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {!isWhite && (
        <defs>
          <linearGradient id={`rxRing-${idSuffix}`} x1="8" y1="8" x2="40" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#7E8BB3" />
            <stop offset="50%" stopColor="#7CAEFF" />
            <stop offset="100%" stopColor="#73D4C3" />
          </linearGradient>
          <linearGradient id={`rxCross-${idSuffix}`} x1="12" y1="12" x2="36" y2="36" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#8A97BD" />
            <stop offset="100%" stopColor="#61709C" />
          </linearGradient>
          <linearGradient id={`rxCheck-${idSuffix}`} x1="12" y1="30" x2="43" y2="10" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#73D4C3" />
            <stop offset="55%" stopColor="#7CAEFF" />
            <stop offset="100%" stopColor="#5B97FF" />
          </linearGradient>
        </defs>
      )}
      <path
        d="M36.5 11.2A17.5 17.5 0 1 0 41.2 21.5"
        stroke={isWhite ? 'rgba(255,255,255,0.85)' : `url(#rxRing-${idSuffix})`}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <rect
        x="19"
        y="10.5"
        width="10"
        height="27"
        rx="3.2"
        fill={isWhite ? 'rgba(255,255,255,0.38)' : `url(#rxCross-${idSuffix})`}
      />
      <rect
        x="10.5"
        y="19"
        width="27"
        height="10"
        rx="3.2"
        fill={isWhite ? 'rgba(255,255,255,0.38)' : `url(#rxCross-${idSuffix})`}
      />
      <path
        d="M12.5 24.5C16.5 24.5 19.5 29 22.5 32.5C27.5 25.5 34.5 16.5 43.2 10.8C44 10.3 44.6 11.2 43.8 11.9C35.8 19.2 28.8 29.2 23.2 37C21.5 39.2 19.2 38.8 17.8 36.2C15.8 32.2 14 27.8 11.5 26C10.8 25.4 11.4 24.5 12.5 24.5Z"
        fill={isWhite ? '#FFFFFF' : `url(#rxCheck-${idSuffix})`}
      />
      <path
        d="M24 20.5V27.5M20.5 24H27.5"
        stroke={isWhite ? '#3F7BFF' : '#FFFFFF'}
        strokeWidth="2.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SectionBadge({ label }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.4, ease: EASE_SMOOTH }}
      className="inline-flex items-center gap-2 rounded-full bg-white border border-[#E5ECF6] px-3.5 py-1.5 shadow-[0_2px_10px_rgba(18,29,77,0.04)]"
    >
      <span className="w-5 h-5 rounded-full bg-[#EFF5FF] flex items-center justify-center">
        <MedSyncSwirl className="w-3.5 h-3.5 text-[#7CAEFF]" />
      </span>
      <span className="text-[10.5px] font-medium tracking-[0.08em] uppercase text-[#7E8BB3]">
        {label}
      </span>
    </motion.div>
  );
}

export function PillCTA({
  label,
  variant = 'white',
  onClick,
  href,
  className = '',
}) {
  const baseClasses =
    'group inline-flex items-center justify-between gap-3 rounded-full pl-5 pr-1.5 py-1.5 text-[13px] font-medium transition-all duration-200 cursor-pointer';

  const variants = {
    white:
      'bg-white text-[#121D4D] shadow-[0_8px_24px_rgba(18,29,77,0.14)] hover:shadow-[0_12px_30px_rgba(18,29,77,0.22)]',
    blue:
      'medsync-btn-gradient text-white shadow-[0_8px_20px_rgba(111,165,255,0.32)] hover:shadow-[0_12px_26px_rgba(111,165,255,0.42)]',
    outline:
      'bg-white text-[#121D4D] border border-[#DCE5F5] hover:border-[#8AB9FF] hover:bg-[#F8FBFF] shadow-[0_4px_14px_rgba(18,29,77,0.04)]',
  };

  const circleVariants = {
    white: 'medsync-btn-gradient text-white',
    blue: 'bg-white text-[#6FA5FF]',
    outline: 'medsync-btn-gradient text-white',
  };

  const content = (
    <>
      <motion.span
        initial={{ width: 0, opacity: 0 }}
        whileInView={{ width: 'auto', opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.45, delay: 0.15, ease: EASE_SMOOTH }}
        className="overflow-hidden whitespace-nowrap inline-block"
      >
        {label}
      </motion.span>
      <span
        className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 ${circleVariants[variant]}`}
      >
        <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.2} />
      </span>
    </>
  );

  if (href) {
    return (
      <motion.a
        whileHover={{ y: -1.5 }}
        whileTap={{ scale: 0.97 }}
        transition={{ duration: 0.18, ease: EASE_SMOOTH }}
        href={href}
        className={`${baseClasses} ${variants[variant]} ${className}`}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      whileHover={{ y: -1.5 }}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.18, ease: EASE_SMOOTH }}
      type="button"
      onClick={onClick}
      className={`${baseClasses} ${variants[variant]} ${className}`}
    >
      {content}
    </motion.button>
  );
}
