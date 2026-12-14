import React, { useMemo, useState } from 'react';
import { Calendar, Clock, User } from 'lucide-react';
import { siteConfig, TimetableSlot } from '../../config/site';
import { Button } from '../ui/Button';
import { Section, SectionHeader } from '../ui/Section';
import { Tabs } from '../ui/Tabs';

export interface TimetableSectionProps {
  onReserveSpot: (slot: TimetableSlot) => void;
}

type DayFilter = 'All' | TimetableSlot['day'];
type PeriodFilter = 'All' | 'Morning' | 'Evening';
type TypeFilter = 'All' | TimetableSlot['classType'];

export const TimetableSection: React.FC<TimetableSectionProps> = ({ onReserveSpot }) => {
  const [dayFilter, setDayFilter] = useState<DayFilter>('Monday');
  const [periodFilter, setPeriodFilter] = useState<PeriodFilter>('All');
  const [typeFilter, setTypeFilter] = useState<TypeFilter>('All');

  const dayTabs: { value: DayFilter; label: string }[] = [
    { value: 'All', label: 'All Days' },
    { value: 'Monday', label: 'Mon' },
    { value: 'Tuesday', label: 'Tue' },
    { value: 'Wednesday', label: 'Wed' },
    { value: 'Thursday', label: 'Thu' },
    { value: 'Friday', label: 'Fri' },
    { value: 'Saturday', label: 'Sat' },
  ];

  const periodTabs: { value: PeriodFilter; label: string }[] = [
    { value: 'All', label: 'All Timings' },
    { value: 'Morning', label: 'Morning' },
    { value: 'Evening', label: 'Evening' },
  ];

  const typeTabs: { value: TypeFilter; label: string }[] = [
    { value: 'All', label: 'All Classes' },
    { value: 'Strength', label: 'Strength' },
    { value: 'Yoga & Mobility', label: 'Yoga & Mobility' },
    { value: 'Zumba & Cardio', label: 'Zumba & Cardio' },
    { value: 'Functional', label: 'Functional' },
  ];

  const filteredSlots = useMemo(() => {
    return siteConfig.timetable.filter((slot) => {
      if (dayFilter !== 'All' && slot.day !== dayFilter) return false;
      if (periodFilter !== 'All' && slot.sessionPeriod !== periodFilter) return false;
      if (typeFilter !== 'All' && slot.classType !== typeFilter) return false;
      return true;
    });
  }, [dayFilter, periodFilter, typeFilter]);

  return (
    <Section id="timetable" tone="ivory" ariaLabelledBy="timetable-heading">
      <SectionHeader
        id="timetable-heading"
        eyebrow="Weekly Studio Schedule"
        title="Find a batch that fits your rhythm"
        subtitle="Filter by day, morning or evening preference, and class focus. Reserve your trial spot in one tap."
      />

      <div className="space-y-4 mb-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Tabs
            ariaLabel="Filter timetable by day"
            options={dayTabs}
            value={dayFilter}
            onChange={setDayFilter}
          />
          <Tabs
            ariaLabel="Filter timetable by morning or evening"
            options={periodTabs}
            value={periodFilter}
            onChange={setPeriodFilter}
          />
        </div>

        <div>
          <Tabs
            ariaLabel="Filter timetable by class type"
            options={typeTabs}
            value={typeFilter}
            onChange={setTypeFilter}
          />
        </div>
      </div>

      {filteredSlots.length === 0 ? (
        <div className="rounded-2xl border border-[#D9B382]/35 bg-white p-10 text-center">
          <p className="font-display text-2xl text-[#2B1537]">
            No batches match this combination
          </p>
          <p className="mt-2 text-sm text-[#1E1A22]/70">
            Try switching to All Timings or All Classes to see available women-only sessions.
          </p>
          <Button
            variant="outline"
            size="sm"
            className="mt-5"
            onClick={() => {
              setDayFilter('All');
              setPeriodFilter('All');
              setTypeFilter('All');
            }}
          >
            Reset Filters
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredSlots.map((slot) => (
            <div
              key={slot.id}
              className="rounded-2xl bg-white border border-[#D9B382]/35 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-[#B76E79]/60 transition-colors"
            >
              <div>
                <p className="text-xs font-medium text-[#9A5560] mb-1">
                  {slot.day} <span aria-hidden="true">·</span> {slot.classType}{' '}
                  <span aria-hidden="true">·</span> {slot.level}
                </p>
                <h3 className="font-display text-2xl font-semibold text-[#2B1537]">
                  {slot.className}
                </h3>
                <div className="mt-2 flex flex-wrap items-center gap-4 text-xs sm:text-sm text-[#1E1A22]/75 tabular-nums">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-4 w-4 text-[#B76E79]" aria-hidden="true" />
                    {slot.time}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <User className="h-4 w-4 text-[#B76E79]" aria-hidden="true" />
                    {slot.trainer}
                  </span>
                </div>
              </div>

              <Button
                variant="secondary"
                size="sm"
                onClick={() => onReserveSpot(slot)}
                className="self-start sm:self-center"
              >
                <Calendar className="h-4 w-4 text-[#9A5560]" aria-hidden="true" />
                Reserve Spot
              </Button>
            </div>
          ))}
        </div>
      )}
    </Section>
  );
};
