'use client';

import { ArrowRight } from 'lucide-react';
import { FAQ_ITEMS, PROCESS_STEPS, PROJECTS, SERVICES } from '@/lib/data';
import { AfterDarkSection } from '../AfterDarkSection';
import { AssetImage } from '../AssetImage';
import { ContactBand } from '../ContactBand';
import { Counters } from '../Counters';
import { FaqAccordion } from '../FaqAccordion';
import { HashLink } from '../HashRouter';
import { ProjectCard } from '../ProjectCard';
import { Reveal } from '../Reveal';

export function HomePage() {
  const featuredProjects = PROJECTS.filter((project) => project.featured).slice(0, 3);

  return (
    <>
      {/* 1. Hero */}
      <section className="bg-[#F3F2EE]">
        <div className="mx-auto max-w-[1240px] px-5 pt-14 pb-16 sm:px-8 sm:pt-20 sm:pb-20 lg:px-10 lg:pt-24 lg:pb-24">
          <div className="mx-auto max-w-[780px] text-center space-y-6">
            <h1 className="font-serif text-[38px] sm:text-[50px] lg:text-[60px] leading-[1.08] tracking-[-0.01em] text-[#1F2523] text-balance">
              Homes that feel settled from day one
            </h1>
            <p className="mx-auto max-w-[740px] text-base sm:text-[18px] leading-relaxed text-[#4F5855] text-balance">
              Quiet residential interiors shaped around light, honest materials and comfort.
            </p>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 pt-2">
              <HashLink
                to="/contact"
                className="inline-flex min-h-[48px] items-center justify-center rounded-[6px] bg-[#2F4A4A] px-7 text-base font-medium text-[#F3F2EE] whitespace-nowrap transition-colors hover:bg-[#253C3C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F4A4A]"
              >
                Book a visit
              </HashLink>
              <HashLink
                to="/projects"
                className="inline-flex min-h-[48px] items-center justify-center rounded-[6px] border border-[#1F2523] bg-transparent px-7 text-base font-medium text-[#1F2523] whitespace-nowrap transition-colors hover:bg-[#E2E3DC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F4A4A]"
              >
                View projects
              </HashLink>
            </div>
          </div>

          <div className="mt-12 sm:mt-14 lg:mt-16">
            <AssetImage
              asset="hero_main"
              alt="Quiet residential living room designed by Nivara Studio with warm wood, linen sofa and natural light"
              aspectClassName="aspect-[4/5] sm:aspect-[16/9]"
              priority
            />
          </div>
        </div>
      </section>

      {/* 2. Counters */}
      <section aria-label="Studio figures" className="bg-[#F3F2EE]">
        <div className="mx-auto max-w-[1240px] px-5 pb-20 sm:px-8 lg:px-10 lg:pb-28">
          <Reveal>
            <Counters />
          </Reveal>
        </div>
      </section>

      {/* 3. Selected projects */}
      <section className="bg-[#F3F2EE]">
        <div className="mx-auto max-w-[1240px] px-5 pb-20 sm:px-8 lg:px-10 lg:pb-28">
          <Reveal>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between pb-10">
              <div className="space-y-2 max-w-[58ch]">
                <h2 className="font-serif text-[32px] sm:text-[40px] leading-[1.16] text-[#1F2523]">
                  Selected projects
                </h2>
                <p className="text-base leading-relaxed text-[#4F5855]">
                  Three recent rooms designed for quiet daily use, generous light and natural wear.
                </p>
              </div>
              <HashLink
                to="/projects"
                className="inline-flex min-h-[44px] items-center gap-2 self-start sm:self-auto text-base font-medium text-[#2F4A4A] whitespace-nowrap border-b border-[#2F4A4A] pb-1 transition-colors hover:text-[#1F2523] hover:border-[#1F2523]"
              >
                <span>View all projects</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </HashLink>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
              {featuredProjects.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. See it after dark */}
      <AfterDarkSection />

      {/* 5. Services */}
      <section className="bg-[#F3F2EE]">
        <div className="mx-auto max-w-[1240px] px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
          <Reveal>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between pb-10">
              <div className="space-y-2 max-w-[58ch]">
                <h2 className="font-serif text-[32px] sm:text-[40px] leading-[1.16] text-[#1F2523]">
                  Services
                </h2>
                <p className="text-base leading-relaxed text-[#4F5855]">
                  Structured support from initial floor plans through final furniture placement.
                </p>
              </div>
              <HashLink
                to="/services"
                className="inline-flex min-h-[44px] items-center gap-2 self-start sm:self-auto text-base font-medium text-[#2F4A4A] whitespace-nowrap border-b border-[#2F4A4A] pb-1 transition-colors hover:text-[#1F2523] hover:border-[#1F2523]"
              >
                <span>Explore all services</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </HashLink>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {SERVICES.map((service) => (
                <HashLink
                  key={service.id}
                  to={`/services?section=${encodeURIComponent(service.id)}`}
                  className="group flex h-full flex-col rounded-[6px] border border-[#CFD1C8] bg-[#F3F2EE] p-4 transition-colors hover:border-[#2F4A4A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F4A4A]"
                >
                  <AssetImage
                    asset={service.image}
                    alt={service.alt}
                    aspectClassName="aspect-[4/3]"
                  />
                  <div className="flex flex-1 flex-col pt-5">
                    <h3 className="font-serif text-[21px] leading-[1.25] text-[#1F2523] group-hover:text-[#2F4A4A] transition-colors">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-base leading-relaxed text-[#4F5855]">
                      {service.summary}
                    </p>
                  </div>
                </HashLink>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. How we work */}
      <section className="border-t border-[#CFD1C8] bg-[#F3F2EE]">
        <div className="mx-auto max-w-[1240px] px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
          <Reveal>
            <div className="max-w-[60ch] space-y-2 pb-10">
              <h2 className="font-serif text-[32px] sm:text-[40px] leading-[1.16] text-[#1F2523]">
                How we work
              </h2>
              <p className="text-base leading-relaxed text-[#4F5855]">
                Four clear stages with realistic durations so you always know what comes next.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {PROCESS_STEPS.map((step) => (
                <article
                  key={step.id}
                  className="flex h-full flex-col rounded-[6px] border border-[#CFD1C8] bg-[#F3F2EE] p-6"
                >
                  <h3 className="font-serif text-[24px] leading-[1.2] text-[#1F2523]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-base font-medium text-[#9C6B4F]">
                    {step.duration}
                  </p>
                  <p className="mt-4 text-base leading-relaxed text-[#4F5855]">
                    {step.description}
                  </p>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7. FAQ */}
      <section className="border-t border-[#CFD1C8] bg-[#F3F2EE]">
        <div className="mx-auto max-w-[1240px] px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
          <Reveal>
            <div className="mx-auto max-w-[640px] text-center space-y-2 pb-10">
              <h2 className="font-serif text-[32px] sm:text-[40px] leading-[1.16] text-[#1F2523]">
                Common questions
              </h2>
              <p className="text-base leading-relaxed text-[#4F5855]">
                Practical notes on budgets, timelines and getting started with our studio.
              </p>
            </div>

            <FaqAccordion items={FAQ_ITEMS} />
          </Reveal>
        </div>
      </section>

      {/* 8. Contact band */}
      <ContactBand />
    </>
  );
}
