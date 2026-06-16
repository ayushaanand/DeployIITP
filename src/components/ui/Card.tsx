import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
}

export const Card = ({ children, className = '', ...props }: CardProps) => {
  return (
    <div 
      className={`rounded-card border border-brand/10 bg-surface/80 p-6 shadow-card transition-all duration-200 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};
