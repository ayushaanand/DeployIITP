"use client";

import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { ANIMATION } from '@/utils/constants';

type SectionSpacing = 'none' | 'sm' | 'md' | 'lg';
type SectionVariant = 'default' | 'alt';

interface SectionProps extends HTMLMotionProps<"section"> {
  children: React.ReactNode;
  spacing?: SectionSpacing;
  variant?: SectionVariant;
  id?: string;
}

const spacingMap: Record<SectionSpacing, string> = {
  none: 'py-0',
  sm:   'py-8 md:py-12',
  md:   'py-16 md:py-20',
  lg:   'py-20 md:py-28',
};

export const Section = ({ children, className = '', spacing = 'md', variant = 'default', id, ...props }: SectionProps) => {
  return (
    <motion.section
      id={id}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-8%" }}
      variants={ANIMATION.fadeUp}
      className={`${spacingMap[spacing]} ${variant === 'alt' ? 'section-alt-bg' : ''} ${className}`}
      {...props}
    >
      {children}
    </motion.section>
  );
};
