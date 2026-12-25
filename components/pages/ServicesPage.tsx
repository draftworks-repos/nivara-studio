'use client';

import { useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { SERVICES } from '@/lib/data';
import { AssetImage } from '../AssetImage';
import { ContactBand } from '../ContactBand';
import { HashLink } from '../HashRouter';
import { Reveal } from '../Reveal';

interface ServicesPageProps {
  section?: string;
}

export function ServicesPage({ section }: ServicesPageProps) {
  useEffect(() => {
    if (!section) return;
    const el = document.getElementById(section);
    if (!el) return;
    const timer = window.setTimeout(() => {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
    return () => window.clearTimeout(timer);
  }, [section]);

  return (
    <>
      <section className="bg-[#F3F2EE]">
        <div className="mx-auto max-w-[1240px] px-5 pt-14 pb-20 sm:px-8 sm:pt-20 lg:px-10 lg:pb-28">
          <div className="max-w-[68ch] space-y-3 pb-14">
            <h1 className="font-serif text-[38px] sm:text-[48px] leading-[1.1] text-[#1F2523]">
              Services
            </h1>
            <p className="text-base sm:text-[18px] leading-relaxed text-[#4F5855]">
              Clear, well-documented interior design tailored to full homes, kitchens and single-room updates.
            </p>
          </div>

          <div className="space-y-20 lg:space-y-24">
            {SERVICES.map((service) => (
              <Reveal key={service.id}>
                <article
                  id={service.id}
                  className="scroll-mt-24 border-t border-[#CFD1C8] pt-12 space-y-8"
                >
                  <AssetImage
                    asset={service.image}
                    alt={service.alt}
                    aspectClassName="aspect-[4/3] sm:aspect-[16/9]"
                  />

                  <div className="space-y-6">
                    <div className="max-w-[70ch] space-y-3">
                      <h2 className="font-serif text-[30px] sm:text-[38px] leading-[1.16] text-[#1F2523]">
                        {service.title}
                      </h2>
                      <p className="text-base font-medium text-[#9C6B4F]">
                        Typical duration: {service.duration}
                      </p>
                      <p className="pt-1 text-base sm:text-[17px] leading-[1.7] text-[#4F5855]">
                        {service.description}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-6 md:grid-cols-3 pt-2">
                      {service.deliverables.map((item) => (
                        <div
                          key={item.heading}
                          className="rounded-[6px] border border-[#CFD1C8] bg-[#F3F2EE] p-6 space-y-2"
                        >
                          <h3 className="text-base font-semibold text-[#1F2523]">
                            {item.heading}
                          </h3>
                          <p className="text-base leading-relaxed text-[#4F5855]">
                            {item.text}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="pt-2">
                      <HashLink
                        to="/contact"
                        className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[6px] bg-[#2F4A4A] px-6 text-base font-medium text-[#F3F2EE] transition-colors hover:bg-[#253C3C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F4A4A]"
                      >
                        <span>Enquire about {service.title.toLowerCase()}</span>
                        <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                      </HashLink>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ContactBand />
    </>
  );
}
