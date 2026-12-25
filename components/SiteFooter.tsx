'use client';

import { SITE_CONFIG } from '@/lib/config';
import { buildEmailHref, buildTelHref, buildWhatsAppHref } from '@/lib/studio';
import { HashLink } from './HashRouter';

const FOOTER_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Projects', to: '/projects' },
  { label: 'Services', to: '/services' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
] as const;

export function SiteFooter() {
  const telHref = buildTelHref(SITE_CONFIG.phone);
  const waHref = buildWhatsAppHref(SITE_CONFIG.whatsapp, SITE_CONFIG.whatsappGreeting);
  const emailHref = buildEmailHref(
    SITE_CONFIG.email,
    SITE_CONFIG.emailSubject,
    'Hello Nivara Studio,\n\nI would like to arrange a consultation for my home.',
  );

  return (
    <footer className="border-t border-[#CFD1C8] bg-[#F3F2EE]">
      <div className="mx-auto max-w-[1240px] px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3 lg:gap-12">
          <div className="space-y-4">
            <HashLink
              to="/"
              className="font-serif text-[26px] leading-none text-[#1F2523] inline-block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F4A4A]"
            >
              {SITE_CONFIG.brandName}
            </HashLink>
            <p className="max-w-[34ch] text-base leading-relaxed text-[#4F5855]">
              {SITE_CONFIG.tagline}
            </p>
            <p className="text-base text-[#4F5855]">{SITE_CONFIG.studioLocation}</p>
          </div>

          <div className="space-y-3">
            <h2 className="text-base font-semibold text-[#1F2523]">Pages</h2>
            <ul className="space-y-1">
              {FOOTER_LINKS.map((link) => (
                <li key={link.to}>
                  <HashLink
                    to={link.to}
                    className="inline-flex min-h-[44px] items-center text-base text-[#4F5855] transition-colors hover:text-[#1F2523]"
                  >
                    {link.label}
                  </HashLink>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-base font-semibold text-[#1F2523]">Get in touch</h2>
            <ul className="space-y-1">
              <li>
                <a
                  href={telHref}
                  className="inline-flex min-h-[44px] items-center text-base text-[#4F5855] transition-colors hover:text-[#1F2523] tabular-nums"
                >
                  {SITE_CONFIG.phone}
                </a>
              </li>
              <li>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center text-base text-[#4F5855] transition-colors hover:text-[#1F2523]"
                >
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={emailHref}
                  className="inline-flex min-h-[44px] items-center text-base text-[#4F5855] transition-colors hover:text-[#1F2523] break-all"
                >
                  {SITE_CONFIG.email}
                </a>
              </li>
            </ul>
            <p className="pt-2 text-base text-[#4F5855]">{SITE_CONFIG.studioHours}</p>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-[#CFD1C8] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-base text-[#4F5855]">
            © {SITE_CONFIG.copyrightYear} {SITE_CONFIG.brandName}.
          </p>
          <p className="text-base text-[#4F5855]">Thoughtful residential interiors.</p>
        </div>
      </div>
    </footer>
  );
}
