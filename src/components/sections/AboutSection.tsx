import React, { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'motion/react';
import { siteConfig, studioImages } from '../../config/site';
import { SafeImage } from '../ui/SafeImage';
import { Section, SectionHeader } from '../ui/Section';

interface AnimatedCounterProps {
  target: number;
  suffix?: string;
}

const AnimatedCounter: React.FC<AnimatedCounterProps> = ({ target, suffix = '' }) => {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const shouldReduceMotion = useReducedMotion();
  const [count, setCount] = useState(shouldReduceMotion ? target : 0);

  useEffect(() => {
    if (!isInView || shouldReduceMotion) {
      if (isInView) setCount(target);
      return;
    }

    let frame = 0;
    const totalFrames = 32;
    const timer = window.setInterval(() => {
      frame += 1;
      const progress = Math.min(frame / totalFrames, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(target * eased));
      if (frame >= totalFrames) {
        window.clearInterval(timer);
      }
    }, 24);

    return () => window.clearInterval(timer);
  }, [isInView, shouldReduceMotion, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {count}
      {suffix}
    </span>
  );
};

export const AboutSection: React.FC = () => {
  return (
    <Section id="about" tone="blush" ariaLabelledBy="about-heading">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-between">
          <div>
            <SectionHeader
              id="about-heading"
              eyebrow="Our Story & Philosophy"
              title="Built for women who deserve an unhurried place to thrive"
            />
            <p className="text-base leading-relaxed text-[#1E1A22]/85 mb-5">
              {siteConfig.brand.story}
            </p>
            <p className="text-base leading-relaxed text-[#1E1A22]/80 mb-8">
              {siteConfig.brand.mission}
            </p>
          </div>

          {/* Founder Note (clean hairline border, no thick left bar) */}
          <div className="rounded-2xl bg-[#FAF6F1] border border-[#D9B382]/45 p-6">
            <p className="font-display text-lg sm:text-xl italic leading-relaxed text-[#2B1537]">
              “{siteConfig.brand.founderNote}”
            </p>
            <p className="mt-3 text-xs font-medium tracking-wide uppercase text-[#9A5560]">
              {siteConfig.brand.founderName} · Founder, {siteConfig.brand.name}
            </p>
          </div>
        </div>

        <div className="lg:col-span-6 flex flex-col">
          <div className="relative flex-1 min-h-[340px] lg:min-h-[480px] rounded-2xl overflow-hidden border border-[#D9B382]/40 shadow-md">
            <SafeImage
              src={studioImages.aboutCoaching}
              alt="Indian female fitness coach guiding dumbbell shoulder press at Parul Fitness Centre"
              className="w-full h-full object-cover"
              containerClassName="w-full h-full min-h-[340px]"
            />
          </div>
        </div>
      </div>

      {/* Full-width 4-column animated stats strip below the 2-column split */}
      <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-6 rounded-2xl bg-white/90 border border-[#D9B382]/35 p-6 sm:p-8">
        {siteConfig.stats.map((stat) => (
          <div key={stat.label} className="text-center sm:text-left">
            <div className="font-display text-3xl sm:text-4xl font-semibold text-[#2B1537]">
              <AnimatedCounter target={stat.value} suffix={stat.suffix} />
            </div>
            <p className="mt-1 text-sm font-medium text-[#1E1A22]/85">{stat.label}</p>
            <p className="mt-0.5 text-[11px] text-[#1E1A22]/50">{stat.note}</p>
          </div>
        ))}
      </div>
    </Section>
  );
};
