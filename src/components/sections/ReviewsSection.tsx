import React from 'react';
import { ExternalLink, Star } from 'lucide-react';
import { siteConfig, TestimonialItem } from '../../config/site';
import { Card } from '../ui/Card';
import { Carousel } from '../ui/Carousel';
import { Section, SectionHeader } from '../ui/Section';

export const ReviewsSection: React.FC = () => {
  const renderReviewCard = (review: TestimonialItem) => (
    <Card className="p-6 h-full flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-0.5" aria-label={`${review.rating} out of 5 stars`}>
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`h-4 w-4 ${
                  i < review.rating
                    ? 'fill-[#D9B382] text-[#D9B382]'
                    : 'text-[#D9B382]/30'
                }`}
                aria-hidden="true"
              />
            ))}
          </div>
          <span className="text-[11px] font-medium text-[#1E1A22]/55">Google Review</span>
        </div>

        <p className="text-sm leading-relaxed text-[#1E1A22]/85 mb-5">
          “{review.text}”
        </p>
      </div>

      <div className="pt-4 border-t border-[#D9B382]/25">
        <p className="font-display text-xl font-semibold text-[#2B1537]">{review.name}</p>
        <p className="text-xs text-[#9A5560] mt-0.5">
          {review.program} <span aria-hidden="true">·</span> {review.dateLabel}
        </p>
      </div>
    </Card>
  );

  return (
    <Section id="reviews" tone="ivory" ariaLabelledBy="reviews-heading">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <SectionHeader
          id="reviews-heading"
          eyebrow="Community Voices"
          title="Words from women who train here"
          subtitle="Hear what women across Agra appreciate about training in our private, female-led sanctuary."
        />

        {/* Overall Rating Summary Bar */}
        <div className="rounded-2xl bg-white border border-[#D9B382]/40 px-6 py-4 flex flex-wrap items-center gap-5 shrink-0">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9A5560]">
              Google Rating Summary
            </p>
            <p className="font-display text-2xl font-semibold text-[#2B1537] tabular-nums">
              {siteConfig.reviewsSummary.averageRating}
            </p>
            <p className="text-[11px] text-[#1E1A22]/60">
              {siteConfig.reviewsSummary.totalReviewsLabel}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={siteConfig.contact.googleReviewReadLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#2B1537] underline underline-offset-4 hover:text-[#9A5560]"
            >
              Read all reviews on Google
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={siteConfig.contact.googleReviewWriteLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-xl bg-[#2B1537] px-4 py-2 text-xs font-medium text-[#FAF6F1] hover:bg-[#1E0D28] transition-colors whitespace-nowrap"
            >
              Write a Review
            </a>
          </div>
        </div>
      </div>

      {/*
        DEV COMMENT: Replace the 6 placeholder testimonials in src/config/site.ts ([REVIEWS_GO_HERE])
        with verified Google Reviews before publishing.
      */}
      <Carousel
        items={siteConfig.testimonials}
        renderItem={renderReviewCard}
        ariaLabel="Member testimonials carousel"
      />
    </Section>
  );
};
