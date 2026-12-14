import React, { useState } from 'react';
import { CheckCircle2, Instagram, Facebook, Youtube } from 'lucide-react';
import { siteConfig } from '../../config/site';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState<string | null>(null);
  const [subscribed, setSubscribed] = useState(false);
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setEmailError('Please enter a valid email address.');
      return;
    }
    setEmailError(null);
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-[#2B1537] text-[#FAF6F1] border-t border-[#D9B382]/25 pb-20 md:pb-10 pt-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#D9B382]/20">
          {/* Brand & Socials */}
          <div className="md:col-span-4 space-y-4">
            <p className="font-display text-3xl font-semibold text-[#FAF6F1]">
              {siteConfig.brand.name}
            </p>
            <p className="text-sm text-[#FAF6F1]/75 leading-relaxed max-w-xs">
              {siteConfig.brand.subTagline} {siteConfig.brand.tagline}
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={siteConfig.contact.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow on Instagram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#D9B382]/35 text-[#FAF6F1]/85 hover:bg-white/10 hover:text-[#D9B382] transition-colors"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={siteConfig.contact.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow on Facebook"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#D9B382]/35 text-[#FAF6F1]/85 hover:bg-white/10 hover:text-[#D9B382] transition-colors"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href={siteConfig.contact.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow on YouTube"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#D9B382]/35 text-[#FAF6F1]/85 hover:bg-white/10 hover:text-[#D9B382] transition-colors"
              >
                <Youtube className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#D9B382] mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FAF6F1]/80">
              <li>
                <a href="#about" className="hover:text-[#D9B382] transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#programs" className="hover:text-[#D9B382] transition-colors">
                  Programs
                </a>
              </li>
              <li>
                <a href="#plans" className="hover:text-[#D9B382] transition-colors">
                  Membership Plans
                </a>
              </li>
              <li>
                <a href="#timetable" className="hover:text-[#D9B382] transition-colors">
                  Timetable
                </a>
              </li>
              <li>
                <a href="#tools" className="hover:text-[#D9B382] transition-colors">
                  Wellness Tools
                </a>
              </li>
            </ul>
          </div>

          {/* Studio Hours */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#D9B382] mb-4">
              Studio Hours
            </h3>
            <ul className="space-y-1.5 text-xs text-[#FAF6F1]/75 tabular-nums">
              <li>Mon – Sat: {siteConfig.openingHours[0].display}</li>
              <li>Sunday: {siteConfig.openingHours[6].display}</li>
            </ul>
            <p className="mt-4 text-xs text-[#FAF6F1]/65 leading-relaxed">
              {siteConfig.contact.addressLine1}, {siteConfig.contact.addressLine2}
            </p>
          </div>

          {/* Newsletter Signup */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#D9B382] mb-3">
              Wellness Notes
            </h3>
            <p className="text-xs text-[#FAF6F1]/75 mb-3 leading-relaxed">
              Occasional batch updates, Agra seasonal wellness tips, and women’s workshop invites.
            </p>
            {subscribed ? (
              <div className="rounded-xl bg-white/10 border border-[#D9B382]/35 px-4 py-3 text-xs text-[#D9B382] flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Thank you for subscribing to our studio notes.</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} noValidate className="space-y-2">
                <label htmlFor="footer-newsletter" className="sr-only">
                  Email address for newsletter
                </label>
                <div className="flex gap-2">
                  <input
                    id="footer-newsletter"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (emailError) setEmailError(null);
                    }}
                    placeholder="you@example.com"
                    className="w-full min-w-0 rounded-xl border border-[#D9B382]/35 bg-white/10 px-3 py-2 text-xs text-[#FAF6F1] placeholder:text-[#FAF6F1]/45 focus:border-[#D9B382] focus:outline-none"
                  />
                  <Button type="submit" variant="primary" size="sm">
                    Join
                  </Button>
                </div>
                {emailError && (
                  <p role="alert" className="text-[11px] text-[#F3E3E1]">
                    {emailError}
                  </p>
                )}
              </form>
            )}
          </div>
        </div>

        {/* Bottom Copyright + Privacy/Terms */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FAF6F1]/65">
          <p>
            © {new Date().getFullYear()} {siteConfig.brand.name}, Agra. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => setLegalModal('privacy')}
              className="hover:text-[#D9B382] underline underline-offset-4 cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setLegalModal('terms')}
              className="hover:text-[#D9B382] underline underline-offset-4 cursor-pointer"
            >
              Terms &amp; Studio Policy
            </button>
          </div>
        </div>
      </div>

      {/* Privacy & Terms Modal */}
      <Modal
        isOpen={Boolean(legalModal)}
        onClose={() => setLegalModal(null)}
        title={legalModal === 'privacy' ? 'Privacy Policy' : 'Terms & Studio Policy'}
        subtitle={siteConfig.brand.name}
      >
        {legalModal === 'privacy' ? (
          <div className="space-y-3 text-sm leading-relaxed text-[#1E1A22]/85">
            <p>
              {siteConfig.brand.name} respects the privacy and dignity of every woman who visits
              our studio or website.
            </p>
            <p>
              Trial booking details (such as your name, phone number, and fitness goals) are used
              solely by our female studio coordinators to schedule your complimentary visit or
              respond to your inquiry.
            </p>
            <p>
              Inside our physical club in Agra, changing suites and locker rooms are strictly
              CCTV-free, and member photos or progress stories are published only with explicit
              consent.
            </p>
          </div>
        ) : (
          <div className="space-y-3 text-sm leading-relaxed text-[#1E1A22]/85">
            <p>
              Membership at {siteConfig.brand.name} is exclusively open to women. All visitors and
              members agree to uphold a calm, respectful, judgement-free floor culture.
            </p>
            <p>
              For safety during pre-natal, postpartum, or rehabilitative exercise, members must
              obtain clearance from a qualified physician prior to training.
            </p>
            <p>
              Membership freeze, transfer, and refund terms vary by plan duration and are reviewed
              transparently at registration in our Agra studio.
            </p>
          </div>
        )}
      </Modal>
    </footer>
  );
};
