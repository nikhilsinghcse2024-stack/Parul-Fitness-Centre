import React from 'react';
import { ArrowDown, MessageCircle, Star } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { siteConfig, studioImages } from '../../config/site';
import { Button } from '../ui/Button';
import { SafeImage } from '../ui/SafeImage';

export interface HeroProps {
  onBookTrial: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onBookTrial }) => {
  const shouldReduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const yParallax = useTransform(scrollY, [0, 600], [0, shouldReduceMotion ? 0 : 90]);

  const whatsappUrl = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${siteConfig.brand.name}, I would love to know more about joining your women-only studio in Agra.`
  )}`;

  return (
    <section
      id="top"
      aria-label="Welcome to Parul Fitness Centre"
      className="relative min-h-[92vh] sm:min-h-screen flex items-center bg-[#2B1537] text-[#FAF6F1] overflow-hidden pt-20 pb-14"
    >
      {/* Parallax Studio Photograph */}
      <motion.div
        style={{ y: yParallax }}
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
      >
        <SafeImage
          src={studioImages.heroStudio}
          alt="Serene women-only training sanctuary at Parul Fitness Centre in Agra"
          loading="eager"
          className="w-full h-full object-cover object-center scale-105"
          containerClassName="w-full h-full"
        />
      </motion.div>

      {/* Measured Contrast Scrim (Aubergine to Deep Rose gradient) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#1E0D28]/92 via-[#2B1537]/80 to-[#2B1537]/55"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#1E0D28]/85 via-transparent to-[#1E0D28]/35"
      />

      <div className="relative z-10 mx-auto max-w-6xl w-full px-5 sm:px-8 py-12">
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="text-xs sm:text-sm font-medium tracking-[0.2em] uppercase text-[#D9B382] mb-4">
            Women-Only Wellness Club · Agra, Uttar Pradesh
          </p>

          <h1 className="font-display text-4xl sm:text-6xl lg:text-[4.25rem] font-semibold leading-[1.06] tracking-tight text-[#FAF6F1]">
            {siteConfig.brand.tagline}
          </h1>

          <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#FAF6F1]/88 max-w-xl">
            Step into Agra’s calm, private sanctuary built exclusively for women. Train with
            certified female coaches across strength, yoga, dance cardio, and sustainable home
            nutrition—without stares, noise, or judgement.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button variant="primary" size="lg" onClick={onBookTrial}>
              Book Free Trial
            </Button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#D9B382]/60 bg-white/10 backdrop-blur-md px-6 py-3.5 text-base font-medium text-[#FAF6F1] hover:bg-white/20 transition-colors min-h-[48px] whitespace-nowrap shrink-0"
            >
              <MessageCircle className="h-4 w-4 text-[#D9B382]" aria-hidden="true" />
              WhatsApp Us
            </a>
          </div>

          {/* Unboxed Editorial Trust Strip */}
          <div className="mt-12 pt-6 border-t border-[#D9B382]/30">
            <ul
              aria-label="Studio assurances"
              className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-[#FAF6F1]/85"
            >
              <li className="flex items-center gap-5">
                <a
                  href="#reviews"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('reviews')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-1.5 text-[#FAF6F1] hover:text-[#D9B382] transition-colors tabular-nums"
                >
                  <Star className="h-3.5 w-3.5 fill-[#D9B382] text-[#D9B382]" aria-hidden="true" />
                  <span className="font-medium">4.9</span>
                  <span className="text-[#FAF6F1]/80">(150+ Reviews)</span>
                </a>
                <span aria-hidden="true" className="text-[#D9B382]">
                  ·
                </span>
              </li>
              {siteConfig.trustStrip.map((item, idx) => (
                <li key={item} className="flex items-center gap-5">
                  <span>{item}</span>
                  {idx < siteConfig.trustStrip.length - 1 && (
                    <span aria-hidden="true" className="text-[#D9B382]">
                      ·
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <a
        href="#safe-space"
        aria-label="Scroll to discover our safe space promise"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById('safe-space')?.scrollIntoView({ behavior: 'smooth' });
        }}
        className="hidden sm:inline-flex items-center gap-2 absolute bottom-6 left-1/2 -translate-x-1/2 text-xs tracking-widest uppercase text-[#D9B382]/85 hover:text-[#FAF6F1] transition-colors"
      >
        <span>Explore Studio</span>
        <ArrowDown className="h-4 w-4" aria-hidden="true" />
      </a>
    </section>
  );
};
