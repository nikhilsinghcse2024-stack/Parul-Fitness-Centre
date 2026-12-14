import React from 'react';
import { CalendarCheck } from 'lucide-react';
import { siteConfig } from '../../config/site';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { SafeImage } from '../ui/SafeImage';
import { Section, SectionHeader } from '../ui/Section';

export interface TrainersSectionProps {
  onBookTrainer: (trainerName: string) => void;
}

export const TrainersSection: React.FC<TrainersSectionProps> = ({ onBookTrainer }) => {
  return (
    <Section id="trainers" tone="ivory" ariaLabelledBy="trainers-heading">
      <SectionHeader
        id="trainers-heading"
        eyebrow="All-Female Coaching Team"
        title="Guided by supportive female coaches"
        subtitle="Meet the women who lead your floor orientation, correct posture with patience, and celebrate every milestone with you."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {siteConfig.trainers.map((trainer) => (
          <Card key={trainer.id} className="overflow-hidden flex flex-col justify-between">
            <div>
              <div className="aspect-[3/4] overflow-hidden bg-[#2B1537]/10">
                <SafeImage
                  src={trainer.image}
                  alt={trainer.imageAlt}
                  className="w-full h-full object-cover object-top"
                  containerClassName="w-full h-full"
                />
              </div>
              <div className="p-5">
                <p className="text-xs font-medium text-[#9A5560] mb-1">
                  {trainer.role}
                </p>
                <h3 className="font-display text-2xl font-semibold text-[#2B1537]">
                  {trainer.name}
                </h3>
                <p className="mt-2 text-xs font-medium text-[#2B1537]/80">
                  {trainer.specialization}
                </p>
                <p className="mt-1 text-xs text-[#1E1A22]/55">
                  Experience: {trainer.experience}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#1E1A22]/75">
                  {trainer.bio}
                </p>
              </div>
            </div>

            <div className="px-5 pb-5">
              <Button
                variant="outline"
                size="sm"
                className="w-full"
                onClick={() => onBookTrainer(trainer.name)}
              >
                <CalendarCheck className="h-4 w-4 text-[#B76E79]" aria-hidden="true" />
                Book a Session
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
};
