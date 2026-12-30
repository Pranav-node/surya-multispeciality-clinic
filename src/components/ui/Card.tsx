import React from 'react';

type CardVariant = 'elevated' | 'surface' | 'filled';

export interface CardProps {
  variant?: CardVariant;
  className?: string;
  id?: string;
  children: React.ReactNode;
}

const variantClasses: Record<CardVariant, string> = {
  elevated: 'bg-white rounded-lg p-gutter-lg shadow-sm border border-border-subtle',
  surface: 'bg-off-white rounded-lg p-gutter-lg border border-border-subtle',
  filled: 'bg-pale-mint rounded-lg p-gutter-lg',
};

/**
 * Reusable card surface following the Minimalist Healthcare elevation system.
 */
export function Card({ variant = 'elevated', className = '', id, children }: CardProps) {
  return (
    <article id={id} className={`${variantClasses[variant]} ${className}`.trim()}>
      {children}
    </article>
  );
}
