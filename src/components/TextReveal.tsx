import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';

type TextRevealElement = 'div' | 'p' | 'h1' | 'h2' | 'h3' | 'blockquote';

interface TextRevealProps {
  as?: TextRevealElement;
  delay?: number;
  y?: number;
  immediate?: boolean;
  className?: string;
  children: ReactNode;
}

const EDITORIAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function TextReveal({
  as = 'div',
  delay = 0,
  y = 18,
  immediate = false,
  className,
  children,
}: TextRevealProps) {
  const prefersReducedMotion = useReducedMotion();
  const MotionTag = motion[as];

  if (prefersReducedMotion) {
    return <MotionTag className={className}>{children}</MotionTag>;
  }

  const transition = {
    duration: 0.75,
    delay,
    ease: EDITORIAL_EASE,
  };

  if (immediate) {
    return (
      <MotionTag
        initial={{ opacity: 0, y }}
        animate={{ opacity: 1, y: 0 }}
        transition={transition}
        className={className}
      >
        {children}
      </MotionTag>
    );
  }

  return (
    <MotionTag
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={transition}
      className={className}
    >
      {children}
    </MotionTag>
  );
}
