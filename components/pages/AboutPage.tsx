'use client';

import { SITE_CONFIG } from '@/lib/config';
import { STUDIO_VALUES } from '@/lib/data';
import { AssetImage } from '../AssetImage';
import { ContactBand } from '../ContactBand';
import { Counters } from '../Counters';
import { Reveal } from '../Reveal';

export function AboutPage() {
  return (
    <>
      <section className="bg-[#F3F2EE]">
        <div className="mx-auto max-w-[1240px] px-5 pt-14 pb-20 sm:px-8 sm:pt-20 lg:px-10 lg:pb-28">
          <div className="mx-auto max-w-[70ch] space-y-6 pb-14">
            <h1 className="font-serif text-[38px] sm:text-[48px] leading-[1.1] text-[#1F2523]">
              About {SITE_CONFIG.brandName}
            </h1>
            <p className="text-base sm:text-[18px] leading-[1.7] text-[#4F5855]">
              Founded in {SITE_CONFIG.studioLocation}, Nivara Studio designs residential interiors that feel settled, unhurried and deeply comfortable from the first week you move in.
            </p>
            <p className="text-base sm:text-[17px] leading-[1.75] text-[#4F5855]">
              We believe a home should lower your shoulders at the front door. Rather than chasing short-lived visual statements, we spend time on daylight paths, calm storage proportions, acoustic warmth and matte finishes that gather quiet character over time.
            </p>
            <p className="text-base sm:text-[17px] leading-[1.75] text-[#4F5855]">
              Every project is delivered alongside a close circle of carpenters, stone yards, textile weavers and lighting specialists who share our respect for accurate joinery and honest timelines.
            </p>
          </div>

          <Reveal>
            <AssetImage
              asset="about_studio"
              alt="Inside Nivara Studio workspace with natural materials and calm daylight"
              aspectClassName="aspect-[4/3] sm:aspect-[16/9]"
              priority
            />
          </Reveal>

          <Reveal className="mt-20 space-y-8">
            <div className="max-w-[60ch] space-y-2">
              <h2 className="font-serif text-[32px] sm:text-[40px] leading-[1.16] text-[#1F2523]">
                What guides our work
              </h2>
              <p className="text-base leading-relaxed text-[#4F5855]">
                Three quiet principles behind every floor plan, surface and fixture we specify.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
              {STUDIO_VALUES.map((value) => (
                <article
                  key={value.id}
                  className="flex h-full flex-col rounded-[6px] border border-[#CFD1C8] bg-[#F3F2EE] p-7 space-y-3"
                >
                  <h3 className="font-serif text-[24px] leading-[1.2] text-[#1F2523]">
                    {value.title}
                  </h3>
                  <p className="text-base leading-relaxed text-[#4F5855]">
                    {value.description}
                  </p>
                </article>
              ))}
            </div>
          </Reveal>

          <Reveal className="mt-20">
            <Counters />
          </Reveal>
        </div>
      </section>

      <ContactBand />
    </>
  );
}
