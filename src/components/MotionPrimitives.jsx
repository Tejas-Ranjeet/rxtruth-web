import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export const EASE_SMOOTH = [0.22, 1, 0.36, 1];

export function FadeSlideUp({
  children,
  delay = 0,
  duration = 0.72,
  y = 18,
  className = '',
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration, delay, ease: EASE_SMOOTH }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function BlurWordReveal({
  text,
  className = '',
  delay = 0,
  stagger = 0.055,
  triggerOnMount = false,
}) {
  const prefersReduced = useReducedMotion();
  const words = text.split(' ');

  if (prefersReduced) {
    return <span className={className}>{text}</span>;
  }

  const containerProps = triggerOnMount
    ? { initial: 'hidden', animate: 'visible' }
    : {
        initial: 'hidden',
        whileInView: 'visible',
        viewport: { once: true, amount: 0.3 },
      };

  return (
    <motion.span
      className={`inline-block ${className}`}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
            delayChildren: delay,
          },
        },
      }}
      {...containerProps}
    >
      {words.map((word, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          className="inline-block mr-[0.26em] last:mr-0"
          variants={{
            hidden: { opacity: 0, y: 10, filter: 'blur(4px)' },
            visible: {
              opacity: 1,
              y: 0,
              filter: 'blur(0px)',
              transition: { duration: 0.6, ease: EASE_SMOOTH },
            },
          }}
        >
          {word}
        </motion.span>
      ))}
    </motion.span>
  );
}

export function CountUpNumber({ target, duration = 1200, suffix = '' }) {
  const prefersReduced = useReducedMotion();
  const [val, setVal] = useState(prefersReduced ? target : 0);

  useEffect(() => {
    if (prefersReduced) {
      return;
    }
    let start = null;
    let rafId;
    const step = (ts) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };
    const timer = setTimeout(() => {
      rafId = requestAnimationFrame(step);
    }, 350);

    return () => {
      clearTimeout(timer);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [target, duration, prefersReduced]);

  const displayVal = prefersReduced ? target : val;

  return (
    <span>
      {displayVal}
      {suffix}
    </span>
  );
}

export function FloatingCard({ children, className = '', duration = 4.2, offset = 4 }) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      animate={{ y: [-offset, offset, -offset] }}
      transition={{ duration, repeat: Infinity, ease: 'easeInOut' }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
