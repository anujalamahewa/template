"use client";

// Animation setup shared by every page. Uses Motion (motion.dev) through
// LazyMotion, so components use the small `m.*` elements, not `motion.*`
// (strict mode throws on `motion.*`). MotionConfig turns transform
// animations off for people who ask for reduced motion; opacity fades still
// run. Add shared transitions and helpers here as pages need them.

import {
  LazyMotion,
  MotionConfig,
  domMax,
  m,
  type Transition,
} from "motion/react";

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domMax} strict>
        {children}
      </LazyMotion>
    </MotionConfig>
  );
}

/** A soft spring with a little overshoot, for things arriving. */
export const bouncy: Transition = {
  type: "spring",
  stiffness: 320,
  damping: 24,
  mass: 0.9,
};

/** Rises, grows and fades into place when it enters the viewport; `delay` staggers a list. */
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <m.div
      className={className}
      data-reveal=""
      initial={{ opacity: 0, y: 28, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ ...bouncy, delay, opacity: { duration: 0.3, delay } }}
    >
      {children}
    </m.div>
  );
}
