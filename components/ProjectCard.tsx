'use client';

import type { Project } from '@/lib/data';
import { AssetImage } from './AssetImage';
import { HashLink } from './HashRouter';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <HashLink
      to={`/projects/${project.slug}`}
      className="group flex h-full flex-col rounded-[6px] border border-[#CFD1C8] bg-[#F3F2EE] p-4 transition-colors hover:border-[#2F4A4A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F4A4A]"
    >
      <AssetImage
        asset={project.image}
        alt={project.alt}
        aspectClassName="aspect-[4/3]"
      />
      <div className="flex flex-1 flex-col pt-5">
        <h3 className="font-serif text-[22px] leading-[1.25] text-[#1F2523] group-hover:text-[#2F4A4A] transition-colors">
          {project.title}
        </h3>
        <p className="mt-2 text-base leading-relaxed text-[#4F5855]">
          {project.roomType} · {project.style}
        </p>
        <p className="mt-auto pt-4 text-base text-[#4F5855] border-t border-[#E2E3DC]">
          {project.budget} · {project.location}
        </p>
      </div>
    </HashLink>
  );
}
