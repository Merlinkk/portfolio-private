import { hasReducedMotionListener, prefersReducedMotion } from 'motion';

// Motion is always on: the OS reduced-motion setting is ignored on purpose.
// Motion reads the OS flag itself and makes layout animations instant, so pin its internal state off.
hasReducedMotionListener.current = true;
prefersReducedMotion.current = false;

export const easing = [0.22, 0.76, 0.24, 1] as const;
export const timings = {
  press: 0.11,
  hover: 0.21,
  content: 0.27,
  exit: 0.12,
  stagger: 0.027,
};
export const islandSpring = { type: 'spring', stiffness: 330, damping: 32, mass: 0.93 } as const;
export const indicatorSpring = { type: 'spring', stiffness: 420, damping: 33, mass: 0.72 } as const;
export const pointerSpring = { stiffness: 260, damping: 31, mass: 0.7 };
// 'not all' never matches, so every reducedMotion check in the site stays false.
export const reducedMotion = matchMedia('not all');
