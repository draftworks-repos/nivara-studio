'use client';

import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PROJECTS } from '@/lib/data';
import { AssetImage } from '../AssetImage';
import { ContactBand } from '../ContactBand';
import { HashLink } from '../HashRouter';
import { Reveal } from '../Reveal';

interface ProjectDetailPageProps {
  slug: string;
}

export function ProjectDetailPage({ slug }: ProjectDetailPageProps) {
  const project = PROJECTS.find((item) => item.slug === slug);

  if (!project) {
    return (
      <section className="bg-[#F3F2EE]">
        <div className="mx-auto max-w-[1240px] px-5 py-24 sm:px-8 lg:px-10 text-center space-y-5">
          <h1 className="font-serif text-[36px] text-[#1F2523]">Project not found</h1>
          <p className="mx-auto max-w-[48ch] text-base leading-relaxed text-[#4F5855]">
            This project link may have moved. Browse all completed interiors to continue exploring.
          </p>
          <div className="pt-2">
            <HashLink
              to="/projects"
              className="inline-flex min-h-[48px] items-center justify-center rounded-[6px] bg-[#2F4A4A] px-6 text-base font-medium text-[#F3F2EE] transition-colors hover:bg-[#253C3C]"
            >
              Back to projects
            </HashLink>
          </div>
        </div>
      </section>
    );
  }

  const enquiryUrl = `/contact?room=${encodeURIComponent(
    project.roomType,
  )}&budget=${encodeURIComponent(project.budget)}&project=${encodeURIComponent(project.title)}`;

  return (
    <>
      <section className="bg-[#F3F2EE]">
        <div className="mx-auto max-w-[1240px] px-5 pt-10 pb-20 sm:px-8 sm:pt-14 lg:px-10 lg:pb-28">
          <HashLink
            to="/projects"
            className="inline-flex min-h-[44px] items-center gap-2 text-base font-medium text-[#4F5855] transition-colors hover:text-[#1F2523]"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Back to projects</span>
          </HashLink>

          <div className="mt-6 max-w-[760px] space-y-3">
            <h1 className="font-serif text-[36px] sm:text-[48px] leading-[1.1] text-[#1F2523] text-balance">
              {project.title}
            </h1>
            <p className="text-base sm:text-[18px] leading-relaxed text-[#4F5855]">
              {project.subtitle}
            </p>
          </div>

          <div className="mt-10">
            <AssetImage
              asset={project.image}
              alt={project.alt}
              aspectClassName="aspect-[4/3] sm:aspect-[16/9]"
              priority
            />
          </div>

          {/* Facts row */}
          <dl className="mt-10 grid grid-cols-2 lg:grid-cols-4 border-t border-b border-[#CFD1C8]">
            <div className="py-6 px-4 sm:px-6 space-y-1">
              <dt className="text-base text-[#4F5855]">Room type</dt>
              <dd className="text-base font-semibold text-[#1F2523]">{project.roomType}</dd>
            </div>
            <div className="py-6 px-4 sm:px-6 space-y-1 border-l border-[#CFD1C8]">
              <dt className="text-base text-[#4F5855]">Style</dt>
              <dd className="text-base font-semibold text-[#1F2523]">{project.style}</dd>
            </div>
            <div className="py-6 px-4 sm:px-6 space-y-1 border-t border-[#CFD1C8] lg:border-t-0 lg:border-l">
              <dt className="text-base text-[#4F5855]">Budget</dt>
              <dd className="text-base font-semibold text-[#1F2523]">{project.budget}</dd>
            </div>
            <div className="py-6 px-4 sm:px-6 space-y-1 border-t border-l border-[#CFD1C8] lg:border-t-0">
              <dt className="text-base text-[#4F5855]">Location</dt>
              <dd className="text-base font-semibold text-[#1F2523]">{project.location}</dd>
            </div>
          </dl>

          {/* Short story */}
          <Reveal className="mx-auto mt-16 max-w-[70ch] space-y-6">
            <h2 className="font-serif text-[28px] sm:text-[34px] leading-[1.2] text-[#1F2523]">
              Project story
            </h2>
            {project.story.map((paragraph, index) => (
              <p key={index} className="text-base sm:text-[17px] leading-[1.75] text-[#4F5855]">
                {paragraph}
              </p>
            ))}
            <p className="pt-2 text-base text-[#4F5855]">
              Floor area: {project.area} · Completed {project.year}
            </p>
          </Reveal>

          {/* 4 detail images in equal grid */}
          <Reveal className="mt-20 space-y-8">
            <h2 className="font-serif text-[28px] sm:text-[34px] leading-[1.2] text-[#1F2523]">
              Material and lighting details
            </h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {project.details.map((detail) => (
                <figure
                  key={detail.asset}
                  className="flex h-full flex-col rounded-[6px] border border-[#CFD1C8] bg-[#F3F2EE] p-4"
                >
                  <AssetImage
                    asset={detail.asset}
                    alt={detail.alt}
                    aspectClassName="aspect-[4/3]"
                  />
                  <figcaption className="pt-4 space-y-1.5">
                    <h3 className="font-serif text-[20px] leading-snug text-[#1F2523]">
                      {detail.title}
                    </h3>
                    <p className="text-base leading-relaxed text-[#4F5855]">
                      {detail.caption}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </Reveal>

          {/* Enquiry box */}
          <Reveal className="mt-20 rounded-[6px] border border-[#CFD1C8] bg-[#E2E3DC] p-8 sm:p-10 text-center space-y-5">
            <h2 className="font-serif text-[28px] sm:text-[34px] leading-[1.2] text-[#1F2523]">
              Planning a similar {project.roomType.toLowerCase()}?
            </h2>
            <p className="mx-auto max-w-[54ch] text-base leading-relaxed text-[#4F5855]">
              Share your floor plan and approximate budget range. We will carry the room details into the enquiry form for you.
            </p>
            <div className="pt-1">
              <HashLink
                to={enquiryUrl}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[6px] bg-[#2F4A4A] px-7 text-base font-medium text-[#F3F2EE] transition-colors hover:bg-[#253C3C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F4A4A]"
              >
                <span>Enquire about this project</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </HashLink>
            </div>
          </Reveal>
        </div>
      </section>

      <ContactBand />
    </>
  );
}
