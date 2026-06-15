import React from 'react';

export const Card = ({ children, className = '' }: { children: React.ReactNode, className?: string }) => {
  return (
    <div className={`rounded-card border border-brand/10 bg-surface/80 p-6 shadow-card transition-all duration-200 hover:border-brand/20 hover:shadow-card-hover ${className}`}>
      {children}
    </div>
  );
};
