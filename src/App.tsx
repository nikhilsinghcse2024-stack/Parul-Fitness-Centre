/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { siteConfig, TimetableSlot } from './config/site';
import { Navbar } from './components/sections/Navbar';
import { Hero } from './components/sections/Hero';
import { SafeSpaceSection } from './components/sections/SafeSpaceSection';
import { AboutSection } from './components/sections/AboutSection';
import { ProgramsSection } from './components/sections/ProgramsSection';
import { FacilitiesSection } from './components/sections/FacilitiesSection';
import { TrainersSection } from './components/sections/TrainersSection';
import { MembershipSection } from './components/sections/MembershipSection';
import { TimetableSection } from './components/sections/TimetableSection';
import { BookingPrefill, TrialBookingSection } from './components/sections/TrialBookingSection';
import { ToolsSection } from './components/sections/ToolsSection';
import { TransformationsSection } from './components/sections/TransformationsSection';
import { ReviewsSection } from './components/sections/ReviewsSection';
import { GallerySection } from './components/sections/GallerySection';
import { WellnessBlogSection } from './components/sections/WellnessBlogSection';
import { FaqSection } from './components/sections/FaqSection';
import { ContactSection } from './components/sections/ContactSection';
import { Footer } from './components/sections/Footer';
import { FloatingUI } from './components/sections/FloatingUI';
import { Button } from './components/ui/Button';

export default function App() {
  const [bookingPrefill, setBookingPrefill] = useState<BookingPrefill | null>(null);
  const [isNotFound, setIsNotFound] = useState<boolean>(() => {
    const path = window.location.pathname;
    return path !== '/' && path !== '/index.html';
  });

  // Inject Schema.org HealthClub / LocalBusiness JSON-LD dynamically from siteConfig
  useEffect(() => {
    const scriptId = 'parul-healthclub-jsonld';
    let scriptEl = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = scriptId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }

    const structuredData = {
      '@context': 'https://schema.org',
      '@type': 'HealthClub',
      name: siteConfig.brand.name,
      description: siteConfig.brand.subTagline,
      url: window.location.origin,
      telephone: siteConfig.contact.phoneDisplay,
      email: siteConfig.contact.email,
      address: {
        '@type': 'PostalAddress',
        streetAddress: siteConfig.contact.addressLine1,
        addressLocality: siteConfig.contact.city,
        addressRegion: siteConfig.contact.state,
        postalCode: siteConfig.contact.postalCode,
        addressCountry: 'IN',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: siteConfig.contact.coordinates.lat,
        longitude: siteConfig.contact.coordinates.lng,
      },
      openingHoursSpecification: siteConfig.openingHours
        .filter((h) => !h.isClosed)
        .flatMap((h) =>
          h.sessions.map((s) => ({
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: h.day,
            opens: s.open,
            closes: s.close,
          }))
        ),
      audience: {
        '@type': 'Audience',
        audienceType: 'Women Only',
      },
    };

    scriptEl.text = JSON.stringify(structuredData);
  }, []);

  const scrollToBooking = (prefill?: BookingPrefill) => {
    if (prefill) {
      setBookingPrefill({ ...prefill });
    }
    const el = document.getElementById('book-trial');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  if (isNotFound) {
    return (
      <main className="min-h-screen bg-[#FAF6F1] text-[#1E1A22] flex items-center justify-center px-6">
        <div className="max-w-md w-full rounded-2xl bg-white border border-[#D9B382]/45 p-8 text-center shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9A5560] mb-2">
            Page Not Found
          </p>
          <h1 className="font-display text-4xl font-semibold text-[#2B1537] mb-3">
            {siteConfig.brand.name}
          </h1>
          <p className="text-sm text-[#1E1A22]/75 leading-relaxed mb-6">
            The page you’re looking for isn’t available. Return to our Agra women-only studio
            home to explore programs, timings, and free trials.
          </p>
          <Button
            variant="primary"
            onClick={() => {
              window.history.pushState({}, '', '/');
              setIsNotFound(false);
            }}
          >
            Return to Studio Home
          </Button>
        </div>
      </main>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF6F1] text-[#1E1A22]">
      {/* Accessible Skip-to-Content Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-xl focus:bg-[#2B1537] focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-[#FAF6F1] focus:shadow-lg"
      >
        Skip to main content
      </a>

      <Navbar onBookTrial={() => scrollToBooking()} />

      <main id="main-content">
        <Hero onBookTrial={() => scrollToBooking()} />

        <SafeSpaceSection />

        <AboutSection />

        <ProgramsSection
          onSelectProgramForTrial={(programTitle) =>
            scrollToBooking({ program: programTitle })
          }
        />

        <FacilitiesSection />

        <TrainersSection
          onBookTrainer={(trainerName) =>
            scrollToBooking({
              program: '1-on-1 Personal Training',
              note: `Interested in a session with ${trainerName}`,
            })
          }
        />

        <MembershipSection
          onSelectPlan={(planSummary) =>
            scrollToBooking({
              program: planSummary,
              note: `Interested in joining the ${planSummary} membership.`,
            })
          }
        />

        <TimetableSection
          onReserveSpot={(slot: TimetableSlot) =>
            scrollToBooking({
              program: slot.className,
              timeSlot: `${slot.day} · ${slot.time} (${slot.sessionPeriod})`,
              note: `Reserve trial spot for ${slot.className} with ${slot.trainer}.`,
            })
          }
        />

        <TrialBookingSection prefill={bookingPrefill} />

        <ToolsSection />

        <TransformationsSection />

        <ReviewsSection />

        <GallerySection />

        <WellnessBlogSection />

        <FaqSection />

        <ContactSection />
      </main>

      <Footer />

      <FloatingUI onBookTrial={() => scrollToBooking()} />
    </div>
  );
}
