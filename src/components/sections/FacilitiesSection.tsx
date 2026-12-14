import React from 'react';
import {
  Activity,
  Dumbbell,
  DoorClosed,
  KeyRound,
  Droplets,
  Wind,
  Music,
  Car,
} from 'lucide-react';
import { siteConfig } from '../../config/site';
import { Section, SectionHeader } from '../ui/Section';

const FACILITY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  cardio: Activity,
  weights: Dumbbell,
  changing: DoorClosed,
  lockers: KeyRound,
  water: Droplets,
  ac: Wind,
  audio: Music,
  parking: Car,
};

export const FacilitiesSection: React.FC = () => {
  return (
    <Section id="facilities" tone="blush" ariaLabelledBy="facilities-heading">
      <SectionHeader
        id="facilities-heading"
        eyebrow="Studio Amenities"
        title="Thoughtful comforts for an effortless routine"
        subtitle="Everything needed so you can step straight from studio sessions back into your day in Agra."
        align="center"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {siteConfig.facilities.map((facility) => {
          const IconComponent = FACILITY_ICONS[facility.id] ?? Activity;
          return (
            <div
              key={facility.id}
              className="rounded-2xl bg-[#FAF6F1] border border-[#D9B382]/35 p-6 transition-colors hover:border-[#B76E79]/60"
            >
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white border border-[#D9B382]/30 text-[#9A5560] mb-4">
                <IconComponent className="h-5 w-5" />
              </div>
              <h3 className="font-display text-xl font-semibold text-[#2B1537]">
                {facility.title}
              </h3>
              <p className="mt-1.5 text-sm text-[#1E1A22]/75 leading-relaxed">
                {facility.detail}
              </p>
            </div>
          );
        })}
      </div>
    </Section>
  );
};
