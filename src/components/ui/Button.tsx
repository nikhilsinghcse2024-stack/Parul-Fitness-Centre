import React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'aubergine';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  children,
  ...rest
}) => {
  const base =
    'inline-flex items-center justify-center gap-2 font-medium whitespace-nowrap shrink-0 rounded-xl transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B76E79] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer';

  const variants: Record<NonNullable<ButtonProps['variant']>, string> = {
    primary:
      'bg-[#B76E79] text-white hover:bg-[#9A5560] shadow-sm hover:shadow-md',
    secondary:
      'bg-[#F3E3E1] text-[#2B1537] hover:bg-[#ebd3d0] border border-[#D9B382]/40',
    outline:
      'bg-transparent text-[#2B1537] border border-[#D9B382] hover:bg-[#F3E3E1]/60',
    ghost:
      'bg-transparent text-[#2B1537] hover:bg-[#2B1537]/5',
    aubergine:
      'bg-[#2B1537] text-[#FAF6F1] hover:bg-[#1E0D28] border border-[#D9B382]/30 shadow-sm',
  };

  const sizes: Record<NonNullable<ButtonProps['size']>, string> = {
    sm: 'px-4 py-2 text-xs min-h-[38px]',
    md: 'px-5 py-2.5 text-sm min-h-[44px]',
    lg: 'px-7 py-3.5 text-base min-h-[48px]',
  };

  return (
    <button
      type={type}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
};
