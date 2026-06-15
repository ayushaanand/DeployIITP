import React from 'react';

interface TypographyProps {
  children: React.ReactNode;
  className?: string;
  as?: React.ElementType;
}

export const Heading = ({ children, className = '', as: Component = 'h2' }: TypographyProps) => {
  return (
    <Component className={`break-words font-bold leading-tight tracking-tight text-brand ${className}`}>
      {children}
    </Component>
  );
};

export const Text = ({ children, className = '', as: Component = 'p' }: TypographyProps) => {
  return (
    <Component className={`text-base leading-relaxed text-brand/70 ${className}`}>
      {children}
    </Component>
  );
};

// Large intro paragraph — for section openers
export const Lead = ({ children, className = '', as: Component = 'p' }: TypographyProps) => {
  return (
    <Component className={`max-w-prose text-xl leading-relaxed text-brand/75 ${className}`}>
      {children}
    </Component>
  );
};
