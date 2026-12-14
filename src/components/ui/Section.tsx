import React from 'react';

export interface SectionProps {
  id?: string;
  tone?: 'ivory' | 'blush' | 'aubergine' | 'white';
  className?: string;
  children: React.ReactNode;
  ariaLabelledBy?: string;
}

export const Section: React.FC<SectionProps> = ({
  id,
  tone = 'ivory',
  className = '',
  children,
  ariaLabelledBy,
}) => {
  const toneClasses: Record<NonNullable<SectionProps['tone']>, string> = {
    ivory: 'bg-[#FAF6F1] text-[#1E1A22]',
    blush: 'bg-[#F3E3E1]/65 text-[#1E1A22]',
    aubergine: 'bg-[#2B1537] text-[#FAF6F1]',
    white: 'bg-white text-[#1E1A22]',
  };

  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledBy}
      className={`py-16 md:py-24 ${toneClasses[tone]} ${className}`}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">{children}</div>
    </section>
  );
};

export interface SectionHeaderProps {
  id?: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  light?: boolean;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  id,
  eyebrow,
  title,
  subtitle,
  align = 'left',
  light = false,
}) => {
  const alignClass = align === 'center' ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl';
  return (
    <div className={`mb-12 ${alignClass}`}>
      {eyebrow && (
        <p
          className={`text-xs font-semibold tracking-[0.18em] uppercase mb-3 ${
            light ? 'text-[#D9B382]' : 'text-[#9A5560]'
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        id={id}
        className={`font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.14] tracking-tight ${
          light ? 'text-[#FAF6F1]' : 'text-[#2B1537]'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-base sm:text-[17px] leading-relaxed ${
            light ? 'text-[#FAF6F1]/80' : 'text-[#1E1A22]/75'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};
