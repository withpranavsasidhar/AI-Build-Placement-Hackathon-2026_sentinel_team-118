import { type Variants, type Transition } from 'framer-motion';

export const DURATION = {
  fast: 0.15,
  normal: 0.2,
  slow: 0.3,
  page: 0.4,
};

export const EASE = {
  smooth: [0.16, 1, 0.3, 1] as const,
  snappy: [0.2, 0.8, 0.2, 1] as const,
  bounce: [0.175, 0.885, 0.32, 1.275] as const,
};

export const springTransition: Transition = {
  type: 'spring',
  damping: 20,
  stiffness: 100,
};

export const smoothTransition: Transition = {
  type: 'tween',
  ease: EASE.smooth as unknown as [number, number, number, number],
  duration: DURATION.normal,
};

export const snappyTransition: Transition = {
  type: 'tween',
  ease: EASE.snappy as unknown as [number, number, number, number],
  duration: DURATION.fast,
};

export const fadeIn: Variants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: DURATION.normal } },
  exit: { opacity: 0, transition: { duration: DURATION.fast } },
};

export const fadeInUp: Variants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: DURATION.normal } },
  exit: { opacity: 0, y: 20, transition: { duration: DURATION.fast } },
};

export const fadeInDown: Variants = {
  initial: { opacity: 0, y: -20 },
  animate: { opacity: 1, y: 0, transition: { duration: DURATION.normal } },
  exit: { opacity: 0, y: -20, transition: { duration: DURATION.fast } },
};

export const fadeInLeft: Variants = {
  initial: { opacity: 0, x: -20 },
  animate: { opacity: 1, x: 0, transition: { duration: DURATION.normal } },
  exit: { opacity: 0, x: -20, transition: { duration: DURATION.fast } },
};

export const fadeInRight: Variants = {
  initial: { opacity: 0, x: 20 },
  animate: { opacity: 1, x: 0, transition: { duration: DURATION.normal } },
  exit: { opacity: 0, x: 20, transition: { duration: DURATION.fast } },
};

export const slideInRight: Variants = {
  initial: { x: '100%' },
  animate: { x: 0, transition: { duration: DURATION.slow } },
  exit: { x: '100%', transition: { duration: DURATION.fast } },
};

export const slideInLeft: Variants = {
  initial: { x: '-100%' },
  animate: { x: 0, transition: { duration: DURATION.slow } },
  exit: { x: '-100%', transition: { duration: DURATION.fast } },
};

export const slideInDown: Variants = {
  initial: { y: '-100%' },
  animate: { y: 0, transition: { duration: DURATION.slow } },
  exit: { y: '-100%', transition: { duration: DURATION.fast } },
};

export const slideInUp: Variants = {
  initial: { y: '100%' },
  animate: { y: 0, transition: { duration: DURATION.slow } },
  exit: { y: '100%', transition: { duration: DURATION.fast } },
};

export const scaleIn: Variants = {
  initial: { opacity: 0, scale: 0.95 },
  animate: { opacity: 1, scale: 1, transition: springTransition },
  exit: { opacity: 0, scale: 0.95, transition: { duration: DURATION.fast } },
};

export const staggerContainer: Variants = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.05,
    },
  },
};

export const listItem: Variants = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0, transition: { duration: DURATION.normal } },
};

export const cardHover: Variants = {
  initial: {
    scale: 1,
    y: 0,
    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
  },
  hover: {
    scale: 1.02,
    y: -4,
    boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
    transition: { duration: DURATION.normal },
  },
};

export const pageTransition: Variants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: DURATION.page } },
  exit: { opacity: 0, y: -20, transition: { duration: DURATION.fast } },
};

export const shimmerAnimation = {
  animate: {
    backgroundPosition: ['100% 0', '-100% 0'],
    transition: {
      repeat: Infinity,
      ease: 'linear' as const,
      duration: 1.5,
    },
  },
};

export const pulseAnimation = {
  animate: {
    opacity: [1, 0.5, 1],
    transition: {
      repeat: Infinity,
      ease: 'easeInOut' as const,
      duration: 2,
    },
  },
};
