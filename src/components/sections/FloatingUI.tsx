import React, { useEffect, useState } from 'react';
import { ArrowUp, CalendarCheck, MessageCircle, Phone, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { siteConfig } from '../../config/site';
import { Button } from '../ui/Button';

export interface FloatingUIProps {
  onBookTrial: () => void;
}

const SESSION_KEY = 'parul_trial_banner_dismissed';

export const FloatingUI: React.FC<FloatingUIProps> = ({ onBookTrial }) => {
  const shouldReduceMotion = useReducedMotion();
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [showTrialOffer, setShowTrialOffer] = useState(false);

  const whatsappUrl = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${siteConfig.brand.name}, I would like to book my complimentary trial session.`
  )}`;

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 520);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Dismissible first-visit offer shown once per session after 12s dwell (no localStorage)
  useEffect(() => {
    let alreadyDismissed = false;
    try {
      alreadyDismissed = window.sessionStorage.getItem(SESSION_KEY) === '1';
    } catch {
      alreadyDismissed = false;
    }

    if (alreadyDismissed) return;

    const timer = window.setTimeout(() => {
      setShowTrialOffer(true);
    }, 12000);

    return () => window.clearTimeout(timer);
  }, []);

  const dismissOffer = () => {
    setShowTrialOffer(false);
    try {
      window.sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // Safe fallback to in-memory React state only
    }
  };

  return (
    <>
      {/* Desktop Floating WhatsApp & Back-to-Top Buttons */}
      <div className="hidden md:flex fixed bottom-6 right-6 z-30 flex-col items-end gap-3">
        {showBackToTop && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#FAF6F1] text-[#2B1537] border border-[#D9B382]/50 shadow-md hover:bg-[#F3E3E1] transition-colors cursor-pointer"
          >
            <ArrowUp className="h-5 w-5" />
          </button>
        )}

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Parul Fitness Centre on WhatsApp"
          className="inline-flex items-center gap-2 rounded-xl bg-[#2B1537] text-[#FAF6F1] border border-[#D9B382]/50 px-4 py-3 text-sm font-medium shadow-lg hover:bg-[#1E0D28] transition-colors"
        >
          <MessageCircle className="h-4 w-4 text-[#D9B382]" aria-hidden="true" />
          <span>WhatsApp Us</span>
        </a>
      </div>

      {/* Compact Sticky Mobile Bottom Bar (<= 15% mobile height: 56px) */}
      <div
        role="region"
        aria-label="Quick studio actions"
        className="md:hidden fixed bottom-0 left-0 right-0 z-30 h-14 bg-[#2B1537]/95 backdrop-blur-md border-t border-[#D9B382]/35 px-3 flex items-center justify-between gap-2"
      >
        <a
          href={siteConfig.contact.phoneHref}
          className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-medium text-[#FAF6F1] hover:bg-white/10"
        >
          <Phone className="h-3.5 w-3.5 text-[#D9B382]" aria-hidden="true" />
          <span>Call</span>
        </a>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-medium text-[#FAF6F1] hover:bg-white/10"
        >
          <MessageCircle className="h-3.5 w-3.5 text-[#D9B382]" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
        <button
          type="button"
          onClick={onBookTrial}
          className="flex-[1.3] inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#B76E79] py-2 px-3 text-xs font-semibold text-white hover:bg-[#9A5560] cursor-pointer"
        >
          <CalendarCheck className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Book Trial</span>
        </button>
      </div>

      {/* Dismissible First-Visit Free Trial Offer Card (in-memory + safe sessionStorage) */}
      <AnimatePresence>
        {showTrialOffer && (
          <motion.aside
            aria-label="Complimentary trial invitation"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
            transition={{ duration: 0.24 }}
            className="fixed bottom-16 md:bottom-6 left-4 right-4 sm:left-6 sm:right-auto sm:max-w-sm z-30 rounded-2xl bg-[#FAF6F1] text-[#1E1A22] border border-[#D9B382]/60 shadow-2xl p-5"
          >
            <button
              type="button"
              onClick={dismissOffer}
              aria-label="Dismiss free trial invitation"
              className="absolute top-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#2B1537]/70 hover:bg-[#F3E3E1] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9A5560] mb-1">
              Complimentary First Visit
            </p>
            <h3 className="font-display text-2xl font-semibold text-[#2B1537] pr-6">
              Claim your free women-only trial class
            </h3>
            <p className="mt-1.5 text-xs text-[#1E1A22]/75 leading-relaxed">
              Experience a guided strength, yoga, or dance cardio session in Agra before deciding.
            </p>
            <div className="mt-4 flex items-center gap-2">
              <Button
                variant="primary"
                size="sm"
                onClick={() => {
                  dismissOffer();
                  onBookTrial();
                }}
              >
                Book Free Trial
              </Button>
              <Button variant="ghost" size="sm" onClick={dismissOffer}>
                Maybe Later
              </Button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
};
