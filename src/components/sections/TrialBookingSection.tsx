import React, { useEffect, useState } from 'react';
import { CheckCircle2, ExternalLink, MessageCircle, ShieldCheck } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { siteConfig } from '../../config/site';
import { Button } from '../ui/Button';
import { Section, SectionHeader } from '../ui/Section';

export interface BookingPrefill {
  program?: string;
  timeSlot?: string;
  note?: string;
}

export interface TrialBookingSectionProps {
  prefill: BookingPrefill | null;
}

interface FormState {
  name: string;
  phone: string;
  ageRange: string;
  goal: string;
  timeSlot: string;
  program: string;
  message: string;
  consent: boolean;
  honeypot: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  consent?: string;
}

const AGE_RANGES = ['18–25', '26–35', '36–45', '46–55', '56+'];

const GOALS = [
  'Strength & Toning',
  'Healthy Weight Loss',
  'Stamina & Energy',
  'Yoga, Mobility & Stress Relief',
  'Pre / Post-Natal Friendly Fitness',
  'Bridal / Milestone Prep',
];

const TIME_SLOTS = [
  'Early Morning (6:00 AM – 8:30 AM)',
  'Mid-Morning (8:30 AM – 11:30 AM)',
  'Evening (4:00 PM – 6:00 PM)',
  'Late Evening (6:00 PM – 8:00 PM)',
  'Sunday Morning (7:00 AM – 10:00 AM)',
];

function validateIndianPhone(raw: string): string | null {
  const digits = raw.replace(/\D/g, '');
  const normalized =
    digits.length === 12 && digits.startsWith('91')
      ? digits.slice(2)
      : digits.length === 11 && digits.startsWith('0')
      ? digits.slice(1)
      : digits;

  if (!/^[6-9]\d{9}$/.test(normalized)) {
    return 'Please enter a valid 10-digit Indian mobile number (starting with 6–9).';
  }
  return null;
}

export const TrialBookingSection: React.FC<TrialBookingSectionProps> = ({ prefill }) => {
  const shouldReduceMotion = useReducedMotion();
  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    ageRange: '26–35',
    goal: GOALS[0],
    timeSlot: TIME_SLOTS[0],
    program: siteConfig.programs[0]?.title ?? 'Strength & Toning',
    message: '',
    consent: false,
    honeypot: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedWaUrl, setSubmittedWaUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!prefill) return;
    setSubmittedWaUrl(null);
    setForm((prev) => ({
      ...prev,
      program: prefill.program ?? prev.program,
      timeSlot: prefill.timeSlot ?? prev.timeSlot,
      message: prefill.note ?? prev.message,
    }));
  }, [prefill]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Anti-spam honeypot check: silently ignore bots without errors
    if (form.honeypot.trim().length > 0) {
      setSubmittedWaUrl('#');
      return;
    }

    const nextErrors: FormErrors = {};
    if (form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    const phoneErr = validateIndianPhone(form.phone);
    if (phoneErr) {
      nextErrors.phone = phoneErr;
    }
    if (!form.consent) {
      nextErrors.consent = 'Please confirm that our female studio team may contact you regarding your trial.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const whatsappSummary = [
      `Hello ${siteConfig.brand.name}, I would like to book a Free Trial session!`,
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Age Range: ${form.ageRange}`,
      `Goal: ${form.goal}`,
      `Preferred Time: ${form.timeSlot}`,
      `Program / Plan Interest: ${form.program}`,
      form.message.trim() ? `Note: ${form.message.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    const waUrl = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
      whatsappSummary
    )}`;

    setSubmittedWaUrl(waUrl);

    // Trigger external WhatsApp link cleanly via anchor element on user submit
    const anchor = document.createElement('a');
    anchor.href = waUrl;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    anchor.click();
  };

  return (
    <Section id="book-trial" tone="blush" ariaLabelledBy="booking-heading">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5">
          <SectionHeader
            id="booking-heading"
            eyebrow="Complimentary Studio Visit"
            title="Book your free women-only trial"
            subtitle="Tour the studio, meet our female coaches, and enjoy a complimentary introductory session before choosing any plan."
          />

          <div className="rounded-2xl bg-[#2B1537] text-[#FAF6F1] p-6 border border-[#D9B382]/35 space-y-4">
            <div className="flex items-start gap-3">
              <ShieldCheck className="h-5 w-5 text-[#D9B382] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h3 className="font-display text-xl font-semibold">
                  Zero pressure, total comfort
                </h3>
                <p className="mt-1 text-sm text-[#FAF6F1]/80 leading-relaxed">
                  Once you submit, our female coordinator confirms your preferred slot on WhatsApp.
                  Carry clean training shoes and comfortable clothes.
                </p>
              </div>
            </div>
            <div className="pt-4 border-t border-[#D9B382]/25 text-xs text-[#D9B382]">
              Location: {siteConfig.contact.addressLine1}, {siteConfig.contact.city}
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-2xl bg-[#FAF6F1] border border-[#D9B382]/45 p-6 sm:p-8 shadow-sm">
            {submittedWaUrl ? (
              <motion.div
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="py-8 text-center space-y-5"
              >
                <div className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F3E3E1] border border-[#D9B382]/50 text-[#2B1537]">
                  <CheckCircle2 className="h-9 w-9 text-[#9A5560]" />
                </div>
                <h3 className="font-display text-3xl font-semibold text-[#2B1537]">
                  Trial Request Prepared, {form.name.split(' ')[0]}!
                </h3>
                <p className="text-sm sm:text-base text-[#1E1A22]/80 max-w-md mx-auto leading-relaxed">
                  We’ve generated your pre-filled WhatsApp message for our studio desk. If WhatsApp
                  did not open automatically, tap the button below to send your slot request.
                </p>

                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  {submittedWaUrl !== '#' && (
                    <a
                      href={submittedWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#B76E79] px-6 py-3 text-sm font-medium text-white hover:bg-[#9A5560] transition-colors min-h-[44px]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      Send on WhatsApp
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                  <Button
                    variant="outline"
                    onClick={() => {
                      setSubmittedWaUrl(null);
                      setForm((prev) => ({ ...prev, name: '', phone: '', message: '' }));
                    }}
                  >
                    Book Another Slot
                  </Button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Honeypot anti-spam field */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="trial-company">Leave this blank</label>
                  <input
                    id="trial-company"
                    name="company"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.honeypot}
                    onChange={(e) => setForm({ ...form, honeypot: e.target.value })}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="trial-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#2B1537] mb-1.5"
                    >
                      Your Name *
                    </label>
                    <input
                      id="trial-name"
                      type="text"
                      required
                      placeholder="e.g. Priya Sharma"
                      value={form.name}
                      onChange={(e) => {
                        setForm({ ...form, name: e.target.value });
                        if (errors.name) setErrors({ ...errors, name: undefined });
                      }}
                      aria-invalid={Boolean(errors.name)}
                      className="w-full rounded-xl border border-[#D9B382]/50 bg-white px-4 py-3 text-sm text-[#1E1A22] placeholder:text-[#1E1A22]/40 focus:border-[#B76E79] focus:outline-none"
                    />
                    {errors.name && (
                      <p role="alert" className="mt-1.5 text-xs text-[#9A2E3D]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="trial-phone"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#2B1537] mb-1.5"
                    >
                      Mobile / WhatsApp Number *
                    </label>
                    <input
                      id="trial-phone"
                      type="tel"
                      inputMode="tel"
                      required
                      placeholder="+91 98XXX XXXXX"
                      value={form.phone}
                      onChange={(e) => {
                        setForm({ ...form, phone: e.target.value });
                        if (errors.phone) setErrors({ ...errors, phone: undefined });
                      }}
                      aria-invalid={Boolean(errors.phone)}
                      className="w-full rounded-xl border border-[#D9B382]/50 bg-white px-4 py-3 text-sm text-[#1E1A22] placeholder:text-[#1E1A22]/40 focus:border-[#B76E79] focus:outline-none"
                    />
                    {errors.phone && (
                      <p role="alert" className="mt-1.5 text-xs text-[#9A2E3D]">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="trial-age"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#2B1537] mb-1.5"
                    >
                      Age Range
                    </label>
                    <select
                      id="trial-age"
                      value={form.ageRange}
                      onChange={(e) => setForm({ ...form, ageRange: e.target.value })}
                      className="w-full rounded-xl border border-[#D9B382]/50 bg-white px-4 py-3 text-sm text-[#1E1A22] focus:border-[#B76E79] focus:outline-none"
                    >
                      {AGE_RANGES.map((age) => (
                        <option key={age} value={age}>
                          {age} years
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="trial-goal"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#2B1537] mb-1.5"
                    >
                      Primary Fitness Goal
                    </label>
                    <select
                      id="trial-goal"
                      value={form.goal}
                      onChange={(e) => setForm({ ...form, goal: e.target.value })}
                      className="w-full rounded-xl border border-[#D9B382]/50 bg-white px-4 py-3 text-sm text-[#1E1A22] focus:border-[#B76E79] focus:outline-none"
                    >
                      {GOALS.map((g) => (
                        <option key={g} value={g}>
                          {g}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="trial-slot"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#2B1537] mb-1.5"
                    >
                      Preferred Time Slot
                    </label>
                    <select
                      id="trial-slot"
                      value={form.timeSlot}
                      onChange={(e) => setForm({ ...form, timeSlot: e.target.value })}
                      className="w-full rounded-xl border border-[#D9B382]/50 bg-white px-4 py-3 text-sm text-[#1E1A22] focus:border-[#B76E79] focus:outline-none"
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                      {!TIME_SLOTS.includes(form.timeSlot) && (
                        <option value={form.timeSlot}>{form.timeSlot}</option>
                      )}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="trial-program"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#2B1537] mb-1.5"
                    >
                      Preferred Program / Plan
                    </label>
                    <select
                      id="trial-program"
                      value={form.program}
                      onChange={(e) => setForm({ ...form, program: e.target.value })}
                      className="w-full rounded-xl border border-[#D9B382]/50 bg-white px-4 py-3 text-sm text-[#1E1A22] focus:border-[#B76E79] focus:outline-none"
                    >
                      {siteConfig.programs.map((p) => (
                        <option key={p.id} value={p.title}>
                          {p.title}
                        </option>
                      ))}
                      {!siteConfig.programs.some((p) => p.title === form.program) && (
                        <option value={form.program}>{form.program}</option>
                      )}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="trial-message"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#2B1537] mb-1.5"
                  >
                    Optional Note (e.g., beginner status, knee comfort, batch preference)
                  </label>
                  <textarea
                    id="trial-message"
                    rows={3}
                    placeholder="Share anything that will help our female coach prepare your trial..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full rounded-xl border border-[#D9B382]/50 bg-white px-4 py-3 text-sm text-[#1E1A22] placeholder:text-[#1E1A22]/40 focus:border-[#B76E79] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.consent}
                      onChange={(e) => {
                        setForm({ ...form, consent: e.target.checked });
                        if (errors.consent) setErrors({ ...errors, consent: undefined });
                      }}
                      className="mt-1 h-4 w-4 rounded border-[#D9B382] text-[#B76E79] focus:ring-[#B76E79]"
                    />
                    <span className="text-xs leading-relaxed text-[#1E1A22]/75">
                      I agree to be contacted via call or WhatsApp by {siteConfig.brand.name}’s
                      female studio desk to schedule my complimentary trial session.
                    </span>
                  </label>
                  {errors.consent && (
                    <p role="alert" className="mt-1.5 text-xs text-[#9A2E3D]">
                      {errors.consent}
                    </p>
                  )}
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  className="w-full text-sm sm:text-base"
                >
                  Confirm Free Trial
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </Section>
  );
};
