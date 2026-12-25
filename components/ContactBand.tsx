'use client';

import { Mail, MessageCircle, Phone } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/config';
import { buildEmailHref, buildTelHref, buildWhatsAppHref } from '@/lib/studio';
import { Reveal } from './Reveal';

interface ContactBandProps {
  heading?: string;
  description?: string;
}

export function ContactBand({
  heading = 'Start a conversation about your home',
  description = 'Reach us directly for a consultation, floor plan review or site visit.',
}: ContactBandProps) {
  const telHref = buildTelHref(SITE_CONFIG.phone);
  const waHref = buildWhatsAppHref(SITE_CONFIG.whatsapp, SITE_CONFIG.whatsappGreeting);
  const emailHref = buildEmailHref(
    SITE_CONFIG.email,
    SITE_CONFIG.emailSubject,
    'Hello Nivara Studio,\n\nI would like to discuss my interior design project.',
  );

  return (
    <section className="border-t border-[#CFD1C8] bg-[#E2E3DC]">
      <div className="mx-auto max-w-[1240px] px-5 py-20 sm:px-8 lg:px-10 lg:py-24">
        <Reveal className="mx-auto max-w-[680px] text-center space-y-6">
          <h2 className="font-serif text-[32px] sm:text-[40px] leading-[1.18] text-[#1F2523] text-balance">
            {heading}
          </h2>
          <p className="text-base leading-relaxed text-[#4F5855]">{description}</p>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 pt-2">
            <a
              href={telHref}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[6px] border border-[#1F2523] bg-transparent px-6 text-base font-medium text-[#1F2523] whitespace-nowrap transition-colors hover:bg-[#1F2523] hover:text-[#F3F2EE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F4A4A]"
            >
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Call</span>
            </a>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[6px] bg-[#2F4A4A] px-6 text-base font-medium text-[#F3F2EE] whitespace-nowrap transition-colors hover:bg-[#253C3C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F4A4A]"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
            <a
              href={emailHref}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[6px] border border-[#1F2523] bg-transparent px-6 text-base font-medium text-[#1F2523] whitespace-nowrap transition-colors hover:bg-[#1F2523] hover:text-[#F3F2EE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F4A4A]"
            >
              <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Email</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
