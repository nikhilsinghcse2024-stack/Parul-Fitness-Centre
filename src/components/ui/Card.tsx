import React from 'react';

export interface CardProps {
  children: React.ReactNode;
  className?: string;
  interactive?: boolean;
  onClick?: () => void;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  interactive = false,
  onClick,
}) => {
  const base =
    'rounded-2xl bg-white/90 border border-[#D9B382]/35 transition-all duration-200';
  const hover = interactive
    ? 'hover:border-[#B76E79]/60 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_-16px_rgba(43,21,55,0.22)] cursor-pointer'
    : 'shadow-[0_6px_24px_-16px_rgba(43,21,55,0.12)]';

  if (onClick) {
    return (
      <div
        role="button"
        tabIndex={0}
        onClick={onClick}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onClick();
          }
        }}
        className={`${base} ${hover} ${className}`}
      >
        {children}
      </div>
    );
  }

  return <div className={`${base} ${hover} ${className}`}>{children}</div>;
};
