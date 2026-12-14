import React, { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GalleryItem, siteConfig } from '../../config/site';
import { SafeImage } from '../ui/SafeImage';
import { Section, SectionHeader } from '../ui/Section';
import { Tabs } from '../ui/Tabs';

type GalleryFilter = 'All' | GalleryItem['category'];

export const GallerySection: React.FC = () => {
  const [filter, setFilter] = useState<GalleryFilter>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filterOptions: { value: GalleryFilter; label: string }[] = [
    { value: 'All', label: 'All Photos' },
    { value: 'Studio', label: 'Studio' },
    { value: 'Classes', label: 'Classes' },
    { value: 'Equipment', label: 'Equipment' },
    { value: 'Events', label: 'Events' },
  ];

  const items = useMemo(() => {
    if (filter === 'All') return siteConfig.gallery;
    return siteConfig.gallery.filter((item) => item.category === filter);
  }, [filter]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % items.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + items.length) % items.length
        );
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [lightboxIndex, items.length]);

  const activeItem = lightboxIndex !== null ? items[lightboxIndex] ?? null : null;

  return (
    <Section id="gallery" tone="blush" ariaLabelledBy="gallery-heading">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <SectionHeader
          id="gallery-heading"
          eyebrow="Inside the Sanctuary"
          title="A calmer kind of fitness space"
          subtitle="Browse our training floor, yoga sanctuary, and women-only group energy in Agra."
        />
        <div className="pb-2">
          <Tabs
            ariaLabel="Filter studio gallery"
            options={filterOptions}
            value={filter}
            onChange={(val) => {
              setFilter(val);
              setLightboxIndex(null);
            }}
          />
        </div>
      </div>

      <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
        {items.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setLightboxIndex(idx)}
            className="group block w-full text-left break-inside-avoid rounded-2xl overflow-hidden bg-white border border-[#D9B382]/35 hover:border-[#B76E79]/60 transition-all cursor-pointer"
          >
            <div className="overflow-hidden bg-[#2B1537]/10">
              <SafeImage
                src={item.image}
                alt={item.alt}
                className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-105"
                containerClassName="aspect-[4/3] w-full"
              />
            </div>
            <div className="p-4">
              <p className="text-[11px] font-medium text-[#9A5560]">{item.category}</p>
              <h3 className="font-display text-xl font-semibold text-[#2B1537] mt-0.5">
                {item.title}
              </h3>
            </div>
          </button>
        ))}
      </div>

      {/* Keyboard-Accessible Lightbox */}
      {activeItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E0D28]/90 backdrop-blur-md p-4 sm:p-8"
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close lightbox"
            className="absolute top-5 right-5 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-[#FAF6F1] hover:bg-white/20 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={() =>
              setLightboxIndex((lightboxIndex - 1 + items.length) % items.length)
            }
            aria-label="Previous photo"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#FAF6F1] hover:bg-white/20 mr-3 cursor-pointer"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          <div className="max-w-4xl w-full rounded-2xl overflow-hidden bg-[#2B1537] border border-[#D9B382]/35">
            <div className="max-h-[70vh] overflow-hidden flex items-center justify-center bg-black/40">
              <SafeImage
                src={activeItem.image}
                alt={activeItem.alt}
                className="max-h-[70vh] w-auto object-contain"
                containerClassName="w-full h-[50vh]"
              />
            </div>
            <div className="p-5 text-[#FAF6F1] flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-xs text-[#D9B382]">{activeItem.category}</p>
                <h3 className="font-display text-2xl font-semibold">{activeItem.title}</h3>
                <p className="text-sm text-[#FAF6F1]/80 mt-0.5">{activeItem.caption}</p>
              </div>
              <span className="text-xs tabular-nums text-[#FAF6F1]/60">
                {lightboxIndex + 1} / {items.length}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setLightboxIndex((lightboxIndex + 1) % items.length)}
            aria-label="Next photo"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#FAF6F1] hover:bg-white/20 ml-3 cursor-pointer"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      )}
    </Section>
  );
};
