import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { useReducedMotionSafe } from '../../hooks/useReducedMotionSafe';
import type { RevealVariant } from '../../lib/motion';
import { REVEAL_AMOUNT, revealVariants } from '../../lib/motion';
import { cn } from '../../lib/utils';

interface RevealProps {
  children: ReactNode;
  className?: string;
  variant?: RevealVariant;
  /** Seconds to wait before the animation starts. */
  delay?: number;
  /** Fraction of the element that must be visible before it animates. */
  amount?: number;
}

/**
 * Scroll-triggered reveal. Animates exactly once, and degrades to a plain
 * element when the visitor has asked for reduced motion.
 */
export function Reveal({
  children,
  className,
  variant = 'up',
  delay = 0,
  amount = REVEAL_AMOUNT,
}: RevealProps) {
  const reduced = useReducedMotionSafe();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      variants={revealVariants(variant, delay)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount }}
    >
      {children}
    </motion.div>
  );
}

interface RevealGroupProps {
  children: ReactNode;
  className?: string;
  /** Seconds between each child's entrance. */
  stagger?: number;
  amount?: number;
}

/** Parent wrapper — children using <RevealItem> animate in sequence. */
export function RevealGroup({
  children,
  className,
  stagger = 0.08,
  amount = 0.15,
}: RevealGroupProps) {
  const reduced = useReducedMotionSafe();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: stagger } },
      }}
    >
      {children}
    </motion.div>
  );
}

interface RevealItemProps {
  children: ReactNode;
  className?: string;
  variant?: RevealVariant;
}

/** Child of <RevealGroup>. Inherits the parent's stagger timing. */
export function RevealItem({ children, className, variant = 'up' }: RevealItemProps) {
  const reduced = useReducedMotionSafe();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div className={cn(className)} variants={revealVariants(variant)}>
      {children}
    </motion.div>
  );
}
