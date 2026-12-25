'use client';

import { useEffect, useState } from 'react';
import { Menu, MessageCircle, Phone, X } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/config';
import { buildTelHref, buildWhatsAppHref } from '@/lib/studio';
import { HashLink, useHashRouter } from './HashRouter';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Projects', to: '/projects' },
  { label: 'Services', to: '/services' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
] as const;

export function SiteHeader() {
  const { route } = useHashRouter();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const menuOpen = openForPath === route.pathname;

  const setMenuOpen = (open: boolean) => {
    setOpenForPath(open ? route.pathname : null);
  };

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenForPath(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  const isActive = (to: string) => {
    if (to === '/') return route.pathname === '/';
    return route.pathname === to || route.pathname.startsWith(`${to}/`);
  };

  const telHref = buildTelHref(SITE_CONFIG.phone);
  const waHref = buildWhatsAppHref(SITE_CONFIG.whatsapp, SITE_CONFIG.whatsappGreeting);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#CFD1C8] bg-[#F3F2EE]">
        <div className="mx-auto flex h-[68px] max-w-[1240px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-10">
          <HashLink
            to="/"
            className="font-serif text-[22px] leading-none tracking-[0.01em] text-[#1F2523] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F4A4A]"
          >
            {SITE_CONFIG.brandName}
          </HashLink>

          <div className="hidden md:flex items-center gap-7 lg:gap-8">
            <nav aria-label="Main navigation" className="flex items-center gap-6 lg:gap-7">
              {NAV_LINKS.map((link) => {
                const active = isActive(link.to);
                return (
                  <HashLink
                    key={link.to}
                    to={link.to}
                    aria-current={active ? 'page' : undefined}
                    className={`min-h-[44px] inline-flex items-center text-base whitespace-nowrap shrink-0 border-b transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F4A4A] ${
                      active
                        ? 'border-[#2F4A4A] text-[#1F2523] font-medium'
                        : 'border-transparent text-[#4F5855] hover:text-[#1F2523] hover:border-[#CFD1C8]'
                    }`}
                  >
                    {link.label}
                  </HashLink>
                );
              })}
            </nav>

            <HashLink
              to="/contact"
              className="inline-flex min-h-[44px] items-center justify-center rounded-[6px] bg-[#2F4A4A] px-5 text-base font-medium text-[#F3F2EE] whitespace-nowrap shrink-0 transition-colors hover:bg-[#253C3C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F4A4A]"
            >
              Book a visit
            </HashLink>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-menu"
            className="md:hidden inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[6px] border border-[#CFD1C8] text-[#1F2523] transition-colors hover:bg-[#E2E3DC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F4A4A]"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </header>

      <div
        id="mobile-navigation-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        className={`menu-overlay fixed inset-0 z-50 flex flex-col justify-between bg-[#F3F2EE] px-5 py-4 sm:px-8 md:hidden ${
          menuOpen
            ? 'pointer-events-auto opacity-100 translate-y-0'
            : 'pointer-events-none opacity-0 -translate-y-3'
        }`}
        aria-hidden={!menuOpen}
      >
        <div className="flex h-[52px] items-center justify-between border-b border-[#CFD1C8] pb-3">
          <HashLink
            to="/"
            tabIndex={menuOpen ? 0 : -1}
            onNavigate={() => setMenuOpen(false)}
            className="font-serif text-[22px] leading-none text-[#1F2523] whitespace-nowrap"
          >
            {SITE_CONFIG.brandName}
          </HashLink>
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            tabIndex={menuOpen ? 0 : -1}
            aria-label="Close menu"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[6px] border border-[#CFD1C8] text-[#1F2523] transition-colors hover:bg-[#E2E3DC]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Mobile navigation" className="flex flex-1 flex-col justify-center gap-2 py-8">
          {NAV_LINKS.map((link) => {
            const active = isActive(link.to);
            return (
              <HashLink
                key={link.to}
                to={link.to}
                tabIndex={menuOpen ? 0 : -1}
                onNavigate={() => setMenuOpen(false)}
                aria-current={active ? 'page' : undefined}
                className={`flex min-h-[56px] items-center justify-between border-b border-[#CFD1C8] font-serif text-[32px] leading-tight transition-colors ${
                  active ? 'text-[#2F4A4A]' : 'text-[#1F2523] hover:text-[#2F4A4A]'
                }`}
              >
                <span>{link.label}</span>
              </HashLink>
            );
          })}
        </nav>

        <div className="space-y-3 border-t border-[#CFD1C8] pt-6 pb-4">
          <div className="grid grid-cols-2 gap-3">
            <a
              href={telHref}
              tabIndex={menuOpen ? 0 : -1}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[6px] border border-[#1F2523] px-4 text-base font-medium text-[#1F2523] transition-colors hover:bg-[#E2E3DC]"
            >
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Call</span>
            </a>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={menuOpen ? 0 : -1}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[6px] bg-[#2F4A4A] px-4 text-base font-medium text-[#F3F2EE] transition-colors hover:bg-[#253C3C]"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          </div>
          <p className="text-center text-base text-[#4F5855]">{SITE_CONFIG.studioLocation}</p>
        </div>
      </div>
    </>
  );
}
