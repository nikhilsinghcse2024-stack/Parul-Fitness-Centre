import React from 'react';
import {
  ShieldCheck,
  Lock,
  HeartHandshake,
  Award,
  Sparkles,
  Clock,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { siteConfig } from '../../config/site';
import { Card } from '../ui/Card';
import { Section, SectionHeader } from '../ui/Section';

const PROMISE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  'women-only': ShieldCheck,
  'privacy-first': Lock,
  'no-judgement': HeartHandshake,
  'female-coaches': Award,
  'clinical-hygiene': Sparkles,
  'flexible-batches': Clock,
};

export const SafeSpaceSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <Section id="safe-space" tone="ivory" ariaLabelledBy="safe-space-heading">
      <SectionHeader
        id="safe-space-heading"
        eyebrow="Our Safe Space Promise"
        title="Privacy, warmth, and respect in every detail"
        subtitle="Designed around what women in Agra actually ask for—a serene club where you feel completely safe to learn, sweat, and grow stronger."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {siteConfig.safeSpacePromises.map((promise, index) => {
          const IconComponent = PROMISE_ICONS[promise.id] ?? ShieldCheck;
          return (
            <motion.div
              key={promise.id}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.35,
                delay: shouldReduceMotion ? 0 : index * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <Card className="p-6 h-full group">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#F3E3E1] text-[#2B1537] border border-[#D9B382]/35 mb-4 transition-transform duration-200 group-hover:scale-105">
                  <IconComponent className="h-5 w-5 text-[#9A5560]" />
                </div>
                <h3 className="font-display text-2xl font-semibold text-[#2B1537] mb-2">
                  {promise.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#1E1A22]/75">
                  {promise.description}
                </p>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
};
