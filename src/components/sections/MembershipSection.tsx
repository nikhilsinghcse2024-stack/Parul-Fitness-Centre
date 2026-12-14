import React, { useState } from 'react';
import { Check, Sparkles } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { BillingCycle, siteConfig } from '../../config/site';
import { Button } from '../ui/Button';
import { Section, SectionHeader } from '../ui/Section';
import { Tabs } from '../ui/Tabs';

export interface MembershipSectionProps {
  onSelectPlan: (planSummary: string) => void;
}

const CYCLE_LABELS: Record<BillingCycle, string> = {
  monthly: 'Monthly',
  quarterly: 'Quarterly',
  halfYearly: 'Half-Yearly',
  yearly: 'Yearly',
};

export const MembershipSection: React.FC<MembershipSectionProps> = ({ onSelectPlan }) => {
  const [billingCycle, setBillingCycle] = useState<BillingCycle>('quarterly');
  const shouldReduceMotion = useReducedMotion();

  const cycleTabs: { value: BillingCycle; label: string }[] = [
    { value: 'monthly', label: 'Monthly' },
    { value: 'quarterly', label: 'Quarterly' },
    { value: 'halfYearly', label: 'Half-Yearly' },
    { value: 'yearly', label: 'Yearly' },
  ];

  return (
    <Section id="plans" tone="blush" ariaLabelledBy="plans-heading">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <SectionHeader
          id="plans-heading"
          eyebrow="Membership Plans"
          title="Flexible memberships built around consistency"
          subtitle="Switch billing durations below—every membership starts with a complimentary studio tour and form orientation."
        />

        <div className="pb-2">
          <Tabs
            ariaLabel="Membership billing duration"
            options={cycleTabs}
            value={billingCycle}
            onChange={setBillingCycle}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        {siteConfig.plans.map((plan) => {
          const isPopular = Boolean(plan.isPopular);
          return (
            <div
              key={plan.id}
              className={`rounded-2xl p-7 flex flex-col justify-between transition-all duration-200 ${
                isPopular
                  ? 'bg-[#2B1537] text-[#FAF6F1] border border-[#D9B382]/60 shadow-xl'
                  : 'bg-[#FAF6F1] text-[#1E1A22] border border-[#D9B382]/40'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-2">
                  <p
                    className={`text-xs font-semibold tracking-wider uppercase ${
                      isPopular ? 'text-[#D9B382]' : 'text-[#9A5560]'
                    }`}
                  >
                    {plan.subtitle}
                  </p>
                  {isPopular && (
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#D9B382]">
                      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                      Most Popular
                    </span>
                  )}
                </div>

                <h3
                  className={`font-display text-3xl font-semibold ${
                    isPopular ? 'text-[#FAF6F1]' : 'text-[#2B1537]'
                  }`}
                >
                  {plan.name}
                </h3>

                <div className="mt-5 pb-5 border-b border-[#D9B382]/25 min-h-[78px]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`${plan.id}-${billingCycle}`}
                      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                      transition={{ duration: 0.18 }}
                    >
                      <div
                        className={`font-display text-3xl sm:text-4xl font-semibold tabular-nums ${
                          isPopular ? 'text-[#FAF6F1]' : 'text-[#2B1537]'
                        }`}
                      >
                        {plan.pricing[billingCycle]}
                      </div>
                      <p
                        className={`mt-1 text-xs ${
                          isPopular ? 'text-[#FAF6F1]/70' : 'text-[#1E1A22]/65'
                        }`}
                      >
                        {plan.perMonthNote[billingCycle]}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>

                <ul className="mt-6 space-y-3">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm">
                      <Check
                        className={`h-4 w-4 shrink-0 mt-0.5 ${
                          isPopular ? 'text-[#D9B382]' : 'text-[#B76E79]'
                        }`}
                        aria-hidden="true"
                      />
                      <span className={isPopular ? 'text-[#FAF6F1]/90' : 'text-[#1E1A22]/80'}>
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <Button
                  variant={isPopular ? 'primary' : 'aubergine'}
                  size="md"
                  className="w-full"
                  onClick={() =>
                    onSelectPlan(`${plan.name} (${CYCLE_LABELS[billingCycle]})`)
                  }
                >
                  Join Now
                </Button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Special Offers Strip */}
      <div className="mt-10 rounded-2xl bg-[#FAF6F1] border border-[#D9B382]/40 p-6 sm:p-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {siteConfig.planOffers.map((offer) => (
            <div key={offer.title}>
              <h4 className="font-display text-xl font-semibold text-[#2B1537]">
                {offer.title}
              </h4>
              <p className="mt-1 text-sm text-[#1E1A22]/75 leading-relaxed">
                {offer.detail}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-5 pt-4 border-t border-[#D9B382]/25 text-xs text-[#1E1A22]/65">
          {siteConfig.joiningFeeNote}
        </p>
      </div>
    </Section>
  );
};
