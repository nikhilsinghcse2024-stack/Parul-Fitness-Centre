import React from 'react';
import { siteConfig } from '../../config/site';
import { Accordion } from '../ui/Accordion';
import { Section, SectionHeader } from '../ui/Section';

export const FaqSection: React.FC = () => {
  return (
    <Section id="faq" tone="blush" ariaLabelledBy="faq-heading">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-4">
          <SectionHeader
            id="faq-heading"
            eyebrow="Common Questions"
            title="Everything you may want to ask first"
            subtitle="Clear answers on women-only privacy, beginners, batch timings, pre/post-natal care, and studio policies."
          />
        </div>
        <div className="lg:col-span-8">
          <Accordion items={siteConfig.faqs} />
        </div>
      </div>
    </Section>
  );
};
