import React, { useState } from 'react';
import { ArrowRight, Info } from 'lucide-react';
import { siteConfig, WellnessArticle } from '../../config/site';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { Modal } from '../ui/Modal';
import { SafeImage } from '../ui/SafeImage';
import { Section, SectionHeader } from '../ui/Section';

export const WellnessBlogSection: React.FC = () => {
  const [activeArticle, setActiveArticle] = useState<WellnessArticle | null>(null);

  return (
    <Section id="wellness-tips" tone="ivory" ariaLabelledBy="blog-heading">
      <SectionHeader
        id="blog-heading"
        eyebrow="Wellness Journal"
        title="Practical notes for strength & everyday balance"
        subtitle="Short, research-grounded reads written for women balancing work, family, and personal wellbeing in Agra."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {siteConfig.articles.map((article) => (
          <Card
            key={article.id}
            interactive
            onClick={() => setActiveArticle(article)}
            className="overflow-hidden flex flex-col justify-between group"
          >
            <div>
              <div className="aspect-[4/3] overflow-hidden bg-[#2B1537]/10">
                <SafeImage
                  src={article.image}
                  alt={article.imageAlt}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  containerClassName="w-full h-full"
                />
              </div>
              <div className="p-5">
                <p className="text-xs font-medium text-[#9A5560] mb-1.5">
                  {article.category} <span aria-hidden="true">·</span> {article.readTime}
                </p>
                <h3 className="font-display text-xl font-semibold text-[#2B1537] leading-snug mb-2">
                  {article.title}
                </h3>
                <p className="text-sm text-[#1E1A22]/75 leading-relaxed">
                  {article.excerpt}
                </p>
              </div>
            </div>

            <div className="px-5 pb-5 pt-2 flex items-center gap-1.5 text-sm font-medium text-[#2B1537] group-hover:text-[#9A5560]">
              <span>Read article</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </div>
          </Card>
        ))}
      </div>

      <Modal
        isOpen={Boolean(activeArticle)}
        onClose={() => setActiveArticle(null)}
        title={activeArticle?.title ?? ''}
        subtitle={
          activeArticle
            ? `${activeArticle.category} · ${activeArticle.readTime}`
            : undefined
        }
      >
        {activeArticle && (
          <div className="space-y-5">
            <div className="aspect-[16/9] rounded-xl overflow-hidden border border-[#D9B382]/35">
              <SafeImage
                src={activeArticle.image}
                alt={activeArticle.imageAlt}
                className="w-full h-full object-cover"
                containerClassName="w-full h-full"
              />
            </div>

            <div className="space-y-4 text-sm sm:text-base leading-relaxed text-[#1E1A22]/85">
              {activeArticle.paragraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            {activeArticle.disclaimer && (
              <div className="rounded-xl bg-[#F3E3E1] border border-[#D9B382]/40 p-4 flex items-start gap-3 text-sm text-[#2B1537]">
                <Info className="h-5 w-5 text-[#9A5560] shrink-0 mt-0.5" aria-hidden="true" />
                <p>{activeArticle.disclaimer}</p>
              </div>
            )}

            <div className="pt-2 flex justify-end">
              <Button variant="aubergine" onClick={() => setActiveArticle(null)}>
                Done Reading
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </Section>
  );
};
