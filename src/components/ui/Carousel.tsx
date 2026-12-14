import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export interface CarouselProps<T> {
  items: T[];
  renderItem: (item: T, index: number) => React.ReactNode;
  itemsPerViewDesktop?: number;
  ariaLabel: string;
}

export function Carousel<T>({
  items,
  renderItem,
  ariaLabel,
}: CarouselProps<T>) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const total = items.length;

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % total);
  };

  // Show 3 items on desktop starting from currentIndex (wrapping cleanly)
  const visibleDesktopIndices = [
    currentIndex % total,
    (currentIndex + 1) % total,
    (currentIndex + 2) % total,
  ];

  return (
    <div role="region" aria-roledescription="carousel" aria-label={ariaLabel}>
      <div className="hidden md:grid md:grid-cols-3 gap-6">
        {visibleDesktopIndices.map((idx, pos) => (
          <div key={`${idx}-${pos}`}>{renderItem(items[idx], idx)}</div>
        ))}
      </div>

      <div className="md:hidden">{renderItem(items[currentIndex], currentIndex)}</div>

      <div className="mt-8 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2" role="tablist" aria-label="Slide selector">
          {items.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setCurrentIndex(idx)}
              aria-label={`View item ${idx + 1} of ${total}`}
              aria-current={currentIndex === idx ? 'true' : undefined}
              className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                currentIndex === idx ? 'w-7 bg-[#B76E79]' : 'w-2 bg-[#D9B382]/50 hover:bg-[#B76E79]/60'
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#D9B382]/50 bg-white text-[#2B1537] hover:bg-[#F3E3E1] transition-colors cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#D9B382]/50 bg-white text-[#2B1537] hover:bg-[#F3E3E1] transition-colors cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
