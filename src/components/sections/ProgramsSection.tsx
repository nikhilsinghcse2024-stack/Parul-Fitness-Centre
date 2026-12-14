import React, { useMemo, useState } from 'react';
import { ArrowRight, Check, Clock, Flame, Info } from 'lucide-react';
import { ProgramItem, siteConfig } from '../../config/site';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { Modal } from '../ui/Modal';
import { SafeImage } from '../ui/SafeImage';
import { Section, SectionHeader } from '../ui/Section';
import { Tabs } from '../ui/Tabs';

export interface ProgramsSectionProps {
  onSelectProgramForTrial: (programTitle: string) => void;
}

export const ProgramsSection: React.FC<ProgramsSectionProps> = ({
  onSelectProgramForTrial,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeProgram, setActiveProgram] = useState<ProgramItem | null>(null);

  const filterTabs = useMemo(
    () => [
      { value: 'All', label: 'All Programs' },
      { value: 'Strength & Tone', label: 'Strength & Functional' },
      { value: 'Cardio & Dance', label: 'Cardio & Zumba' },
      { value: 'Mind & Care', label: 'Yoga & Pre/Post-Natal' },
      { value: 'Coaching & Diet', label: 'Personal & Nutrition' },
    ],
    []
  );

  const filteredPrograms = useMemo(() => {
    if (selectedCategory === 'All') return siteConfig.programs;
    if (selectedCategory === 'Strength & Tone') {
      return siteConfig.programs.filter((p) =>
        ['strength-toning', 'functional-training', 'weight-loss'].includes(p.id)
      );
    }
    if (selectedCategory === 'Cardio & Dance') {
      return siteConfig.programs.filter((p) =>
        ['cardio-conditioning', 'zumba-dance'].includes(p.id)
      );
    }
    if (selectedCategory === 'Mind & Care') {
      return siteConfig.programs.filter((p) =>
        ['yoga-flexibility', 'pre-post-natal'].includes(p.id)
      );
    }
    return siteConfig.programs.filter((p) =>
      ['personal-training', 'diet-nutrition'].includes(p.id)
    );
  }, [selectedCategory]);

  return (
    <Section id="programs" tone="ivory" ariaLabelledBy="programs-heading">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <SectionHeader
          id="programs-heading"
          eyebrow="Curated Training"
          title="Nine thoughtful ways to build lasting strength"
          subtitle="Select any program to view session duration, intensity, and who it suits best."
        />
      </div>

      <div className="mb-8">
        <Tabs
          ariaLabel="Filter training programs"
          options={filterTabs}
          value={selectedCategory}
          onChange={setSelectedCategory}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPrograms.map((program) => (
          <Card
            key={program.id}
            interactive
            onClick={() => setActiveProgram(program)}
            className="overflow-hidden flex flex-col justify-between group"
          >
            <div>
              <div className="aspect-[4/3] overflow-hidden bg-[#2B1537]/10">
                <SafeImage
                  src={program.image}
                  alt={program.imageAlt}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  containerClassName="w-full h-full"
                />
              </div>

              <div className="p-6">
                <p className="text-xs font-medium text-[#9A5560] mb-1.5">
                  {program.category} <span aria-hidden="true">·</span> {program.duration}
                </p>
                <h3 className="font-display text-2xl font-semibold text-[#2B1537] mb-2">
                  {program.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#1E1A22]/75">
                  {program.summary}
                </p>
              </div>
            </div>

            <div className="px-6 pb-6 pt-2 flex items-center justify-between border-t border-[#D9B382]/20">
              <span className="text-xs text-[#1E1A22]/65">{program.intensity}</span>
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2B1537] group-hover:text-[#9A5560]">
                View details
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </div>
          </Card>
        ))}
      </div>

      <Modal
        isOpen={Boolean(activeProgram)}
        onClose={() => setActiveProgram(null)}
        title={activeProgram?.title ?? ''}
        subtitle={activeProgram?.category}
      >
        {activeProgram && (
          <div className="space-y-6">
            <div className="aspect-[16/9] rounded-xl overflow-hidden border border-[#D9B382]/35">
              <SafeImage
                src={activeProgram.image}
                alt={activeProgram.imageAlt}
                className="w-full h-full object-cover"
                containerClassName="w-full h-full"
              />
            </div>

            <div className="flex flex-wrap items-center gap-6 text-sm text-[#2B1537] border-b border-[#D9B382]/25 pb-4">
              <span className="inline-flex items-center gap-2">
                <Clock className="h-4 w-4 text-[#B76E79]" aria-hidden="true" />
                {activeProgram.duration}
              </span>
              <span className="inline-flex items-center gap-2">
                <Flame className="h-4 w-4 text-[#B76E79]" aria-hidden="true" />
                {activeProgram.intensity}
              </span>
            </div>

            <div>
              <h4 className="font-semibold text-sm uppercase tracking-wider text-[#9A5560] mb-1.5">
                Overview
              </h4>
              <p className="text-sm sm:text-base leading-relaxed text-[#1E1A22]/85">
                {activeProgram.summary}
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-sm uppercase tracking-wider text-[#9A5560] mb-1.5">
                Who It Is For
              </h4>
              <p className="text-sm sm:text-base leading-relaxed text-[#1E1A22]/85">
                {activeProgram.whoItIsFor}
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-sm uppercase tracking-wider text-[#9A5560] mb-2">
                Key Benefits
              </h4>
              <ul className="space-y-2">
                {activeProgram.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-2.5 text-sm text-[#1E1A22]/85">
                    <Check className="h-4 w-4 text-[#B76E79] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            {activeProgram.medicalNote && (
              <div className="rounded-xl bg-[#F3E3E1] border border-[#D9B382]/40 p-4 flex items-start gap-3 text-sm text-[#2B1537]">
                <Info className="h-5 w-5 text-[#9A5560] shrink-0 mt-0.5" aria-hidden="true" />
                <p>{activeProgram.medicalNote}</p>
              </div>
            )}

            <div className="pt-2 flex flex-wrap justify-end gap-3">
              <Button variant="outline" onClick={() => setActiveProgram(null)}>
                Close
              </Button>
              <Button
                variant="primary"
                onClick={() => {
                  const title = activeProgram.title;
                  setActiveProgram(null);
                  onSelectProgramForTrial(title);
                }}
              >
                Book Trial for This Program
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </Section>
  );
};
