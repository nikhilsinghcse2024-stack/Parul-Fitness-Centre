import React, { useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { siteConfig } from '../../config/site';
import { Card } from '../ui/Card';
import { SafeImage } from '../ui/SafeImage';
import { Section, SectionHeader } from '../ui/Section';

export const TransformationsSection: React.FC = () => {
  const [sliderPos, setSliderPos] = useState<number>(52);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = (clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSliderPos(Math.max(8, Math.min(92, Math.round(pct))));
  };

  const { comparison, stories, consentNote } = siteConfig.transformations;

  return (
    <Section id="results" tone="blush" ariaLabelledBy="results-heading">
      <SectionHeader
        id="results-heading"
        eyebrow="Progress & Member Stories"
        title="Confidence built steadily, week by week"
        subtitle={consentNote}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Before / After Interactive Comparison Slider */}
        <div className="lg:col-span-6 flex flex-col">
          <div
            ref={containerRef}
            onPointerDown={(e) => {
              draggingRef.current = true;
              (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
              updateFromClientX(e.clientX);
            }}
            onPointerMove={(e) => {
              if (!draggingRef.current) return;
              updateFromClientX(e.clientX);
            }}
            onPointerUp={() => {
              draggingRef.current = false;
            }}
            className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#D9B382]/45 bg-[#2B1537] select-none touch-none cursor-ew-resize shadow-md"
          >
            {/* After layer (full width base) */}
            <SafeImage
              src={comparison.afterImage}
              alt={comparison.afterAlt}
              className="absolute inset-0 w-full h-full object-cover"
              containerClassName="absolute inset-0 w-full h-full"
            />

            {/* Before layer clipped to sliderPos */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
            >
              <SafeImage
                src={comparison.beforeImage}
                alt={comparison.beforeAlt}
                className="w-full h-full object-cover"
                containerClassName="w-full h-full"
              />
            </div>

            {/* Subtle top labels */}
            <div className="absolute top-3 left-3 bg-[#1E0D28]/80 backdrop-blur-sm text-[#FAF6F1] text-[11px] font-medium px-3 py-1 rounded-lg pointer-events-none">
              {comparison.beforeLabel}
            </div>
            <div className="absolute top-3 right-3 bg-[#2B1537]/85 backdrop-blur-sm text-[#D9B382] text-[11px] font-medium px-3 py-1 rounded-lg pointer-events-none">
              {comparison.afterLabel}
            </div>

            {/* Vertical divider + handle */}
            <div
              aria-hidden="true"
              style={{ left: `${sliderPos}%` }}
              className="absolute top-0 bottom-0 w-[2px] bg-[#D9B382] -translate-x-1/2 pointer-events-none"
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-[#2B1537] border-2 border-[#D9B382] text-[#FAF6F1] flex items-center justify-center shadow-lg">
                <MoveHorizontal className="h-4 w-4" />
              </div>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between gap-4">
            <label htmlFor="before-after-range" className="text-xs text-[#1E1A22]/75">
              Drag image or slide to compare
            </label>
            <input
              id="before-after-range"
              type="range"
              min={8}
              max={92}
              value={sliderPos}
              onChange={(e) => setSliderPos(Number(e.target.value))}
              aria-label="Before and after comparison slider"
              className="w-40 accent-[#B76E79] cursor-pointer"
            />
          </div>
          <p className="mt-2 text-[11px] text-[#1E1A22]/55">{comparison.caption}</p>
        </div>

        {/* Member Stories */}
        <div className="lg:col-span-6 flex flex-col justify-between gap-4">
          {stories.map((story) => (
            <Card key={story.id} className="p-6">
              <p className="text-xs font-medium text-[#9A5560] mb-1.5">
                {story.focus} <span aria-hidden="true">·</span> {story.duration}
              </p>
              <h3 className="font-display text-2xl font-semibold text-[#2B1537]">
                {story.memberName}
              </h3>
              <p className="text-xs text-[#1E1A22]/60 mb-3">{story.ageGroup}</p>
              <p className="text-sm leading-relaxed text-[#1E1A22]/80">“{story.story}”</p>
              <p className="mt-3 text-[11px] text-[#1E1A22]/50">{story.outcomeNote}</p>
            </Card>
          ))}
        </div>
      </div>
    </Section>
  );
};
