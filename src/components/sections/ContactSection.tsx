import React, { useMemo } from 'react';
import {
  Clock,
  Compass,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import { siteConfig } from '../../config/site';
import { Section, SectionHeader } from '../ui/Section';

function getLiveIstStatus(): { isOpen: boolean; todayLabel: string } {
  try {
    const now = new Date();
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Kolkata',
      weekday: 'long',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).formatToParts(now);

    const weekday = parts.find((p) => p.type === 'weekday')?.value ?? 'Monday';
    const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? '0');
    const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');
    const currentMinutes = hour * 60 + minute;

    const todayConfig = siteConfig.openingHours.find(
      (h) => h.day.toLowerCase() === weekday.toLowerCase()
    );

    if (!todayConfig || todayConfig.isClosed || todayConfig.sessions.length === 0) {
      return { isOpen: false, todayLabel: todayConfig?.display ?? 'Closed today' };
    }

    const isOpen = todayConfig.sessions.some((session) => {
      const [openH, openM] = session.open.split(':').map(Number);
      const [closeH, closeM] = session.close.split(':').map(Number);
      const openMin = openH * 60 + openM;
      const closeMin = closeH * 60 + closeM;
      return currentMinutes >= openMin && currentMinutes < closeMin;
    });

    return { isOpen, todayLabel: `${todayConfig.day}: ${todayConfig.display}` };
  } catch {
    return { isOpen: false, todayLabel: 'See opening hours below' };
  }
}

export const ContactSection: React.FC = () => {
  const { lat, lng } = siteConfig.contact.coordinates;
  const mapEmbedUrl = `https://maps.google.com/maps?q=Parul+Fitness+Centre,+Kamla+Nagar,+Agra&ll=${lat},${lng}&z=17&output=embed`;
  const whatsappUrl = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${siteConfig.brand.name}, I would like directions / details to visit your studio.`
  )}`;

  const liveStatus = useMemo(() => getLiveIstStatus(), []);

  return (
    <Section id="contact" tone="ivory" ariaLabelledBy="contact-heading">
      <SectionHeader
        id="contact-heading"
        eyebrow="Visit the Club"
        title="Find us in Agra"
        subtitle="Drop by during studio hours for a private tour with our female desk team, or reach us directly by phone or WhatsApp."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left: Contact & Hours Card */}
        <div className="lg:col-span-5 rounded-2xl bg-white border border-[#D9B382]/40 p-6 sm:p-8 flex flex-col justify-between space-y-6">
          <div className="space-y-5">
            {/* Live Open/Closed Badge (icon + explicit text, never color-only) */}
            <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#D9B382]/25">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#2B1537]">
                {liveStatus.isOpen ? (
                  <>
                    <CheckCircle2 className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                    <span className="text-emerald-800">Open Now (IST)</span>
                  </>
                ) : (
                  <>
                    <XCircle className="h-4 w-4 text-[#9A2E3D]" aria-hidden="true" />
                    <span className="text-[#9A2E3D]">Currently Closed (IST)</span>
                  </>
                )}
              </div>
              <span className="text-xs text-[#1E1A22]/65 tabular-nums">
                {liveStatus.todayLabel}
              </span>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="h-5 w-5 text-[#B76E79] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#9A5560]">
                  Studio Address
                </p>
                <p className="mt-1 text-sm font-medium text-[#2B1537]">
                  {siteConfig.contact.addressLine1}
                </p>
                <p className="text-sm text-[#1E1A22]/75">
                  {siteConfig.contact.addressLine2}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="h-5 w-5 text-[#B76E79] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#9A5560]">
                  Phone &amp; Desk Inquiries
                </p>
                <a
                  href={siteConfig.contact.phoneHref}
                  className="mt-1 inline-block text-sm font-medium text-[#2B1537] hover:text-[#9A5560] underline underline-offset-4 tabular-nums"
                >
                  {siteConfig.contact.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="h-5 w-5 text-[#B76E79] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#9A5560]">
                  Email
                </p>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="mt-1 inline-block text-sm font-medium text-[#2B1537] hover:text-[#9A5560] underline underline-offset-4 break-all"
                >
                  {siteConfig.contact.email}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3 pt-2 border-t border-[#D9B382]/25">
              <Clock className="h-5 w-5 text-[#B76E79] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="w-full">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#9A5560] mb-2">
                  Opening Hours
                </p>
                <ul className="space-y-1.5 text-xs sm:text-sm">
                  {siteConfig.openingHours.map((item) => (
                    <li
                      key={item.day}
                      className="flex items-center justify-between gap-2 text-[#1E1A22]/80"
                    >
                      <span className="font-medium text-[#2B1537]">{item.day}</span>
                      <span className="tabular-nums">{item.display}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={siteConfig.contact.googleMapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#2B1537] px-4 py-3 text-sm font-medium text-[#FAF6F1] hover:bg-[#1E0D28] transition-colors min-h-[44px] whitespace-nowrap"
            >
              <Compass className="h-4 w-4 text-[#D9B382]" aria-hidden="true" />
              Get Directions
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#B76E79] px-4 py-3 text-sm font-medium text-white hover:bg-[#9A5560] transition-colors min-h-[44px] whitespace-nowrap"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp Desk
            </a>
          </div>
        </div>

        {/* Right: Embedded Google Map */}
        <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-[#D9B382]/40 bg-[#F3E3E1] min-h-[380px] flex flex-col">
          <iframe
            title={`${siteConfig.brand.name} Agra Location Map`}
            src={mapEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full h-full min-h-[380px] border-0 flex-1"
          />
        </div>
      </div>
    </Section>
  );
};
