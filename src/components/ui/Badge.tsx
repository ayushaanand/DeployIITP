import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'brand' | 'action' | 'outline' | 'secondary' | 'success';
  className?: string;
}

export const Badge = ({ children, variant = 'brand', className = '' }: BadgeProps) => {
  const variants = {
    brand:     "bg-brand/8 text-brand ring-1 ring-brand/15 font-semibold",
    action:    "bg-action/20 text-brand/90 font-bold",
    outline:   "border border-brand/20 text-brand/70",
    secondary: "bg-brand/5 text-brand/60 ring-1 ring-brand/10",
    success:   "bg-green-50 text-green-700 ring-1 ring-green-200 font-medium",
  };
  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
};
