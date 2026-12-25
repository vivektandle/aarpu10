import React from 'react';
import { motion } from 'framer-motion';

const DEFAULT_LETTERS = ['A', 'A', 'R', 'P', 'U'];

const containerVariants = {
  hidden: {},
  visible: (delay = 0.08) => ({
    transition: {
      delayChildren: delay,
      staggerChildren: 0.12,
    },
  }),
};

const letterVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

/**
 * Architectural uppercase AARPU text watermark.
 * Animates letter-by-letter smoothly when entering the viewport (or immediately inside modals).
 */
export default function AarpuLogoWatermark({
  text = 'AARPU',
  className = '',
  positionClassName = 'right-4 sm:right-8 top-2 sm:top-3',
  sizeClassName = 'text-[56px] sm:text-[96px] md:text-[128px] lg:text-[152px]',
  trackingClassName = 'tracking-[0.14em]',
  leadingClassName = 'leading-none',
  letterClassName = '',
  spread = false,
  tone = 'light',
  delay = 0.08,
  immediate = false,
  colorClassName,
}) {
  const letters = text ? text.split('') : DEFAULT_LETTERS;
  const resolvedColor =
    colorClassName ||
    (tone === 'dark' ? 'text-white/[0.07]' : 'text-[#FF393B]/[0.09]');

  const hasExplicitPosition = /\b(relative|static|fixed|sticky)\b/.test(positionClassName);

  return (
    <motion.div
      aria-hidden="true"
      custom={delay}
      variants={containerVariants}
      initial="hidden"
      {...(immediate
        ? { animate: 'visible' }
        : {
            whileInView: 'visible',
            viewport: { once: true, amount: 0.01 },
          })}
      className={`${
        hasExplicitPosition ? '' : 'absolute'
      } pointer-events-none select-none z-0 ${
        spread ? 'w-full flex items-center justify-between' : `inline-flex items-center ${trackingClassName}`
      } whitespace-nowrap max-w-full font-display font-bold uppercase ${leadingClassName} ${resolvedColor} ${positionClassName} ${sizeClassName} ${className}`}
    >
      {letters.map((letter, idx) => (
        <motion.span
          key={`${letter}-${idx}`}
          variants={letterVariants}
          className={letterClassName}
        >
          {letter}
        </motion.span>
      ))}
    </motion.div>
  );
}
