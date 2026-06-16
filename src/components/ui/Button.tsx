"use client";

import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';

interface ButtonProps extends HTMLMotionProps<"button"> {
  variant?: 'primary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = '', variant = 'primary', size = 'md', isLoading, leftIcon, rightIcon, children, ...props }, ref) => {

    const baseStyles = "inline-flex items-center justify-center gap-2 font-medium tracking-wide rounded-lg transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-action/50 disabled:opacity-50 disabled:pointer-events-none";

    const variants = {
      primary: "bg-brand text-surface shadow-sm hover:bg-brand/90 hover:shadow-glow-action active:scale-[0.98]",
      outline: "border border-brand/40 text-brand hover:border-brand hover:bg-brand/5 hover:shadow-glow-action active:scale-[0.98]",
      ghost:   "text-brand hover:bg-brand/8 active:scale-[0.98]",
    };

    const sizes = {
      sm: "h-9 px-4 text-sm",
      md: "min-h-touch px-6 text-base",
      lg: "min-h-btn-lg px-8 text-lg",
    };

    return (
      <motion.button
        ref={ref}
        whileTap={{ scale: 0.98 }}
        className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
        disabled={isLoading || props.disabled}
        {...props}
      >
        {isLoading ? (
          <span className="inline-block size-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
        ) : leftIcon ? (
          <span className="size-4">{leftIcon}</span>
        ) : null}
        {children as React.ReactNode}
        {rightIcon && !isLoading ? (
          <span className="size-4">{rightIcon}</span>
        ) : null}
      </motion.button>
    );
  }
);

Button.displayName = "Button";
