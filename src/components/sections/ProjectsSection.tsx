"use client";

import SectionWrapper from "@/components/SectionWrapper";
import ProjectCard from "@/components/ProjectCard";
import Image from "next/image";
import { Indie_Flower } from "next/font/google";
import swirlArrow from "../../../public/swirl_arrow.png";
import projectData from "../../../public/projects.json";

export type ProjectData = {
  title: string;
  description: string;
  url?: string;
  githubUrl?: string;
  tags: string[];
  category: string;
};

const indieFlower = Indie_Flower({ weight: "400", subsets: ["latin"] });
const projects: ProjectData[] = projectData;

const ProjectsSection = () => {
  return (
    <SectionWrapper
      title={{
        eyebrow: "06 / Projects",
        header: "What I've made",
        description:
          "A mix of systems work and tools built to understand how things work underneath — compilers, emulators, allocators, and low-latency infrastructure, alongside some production web work.",
      }}
    >
      <div className="mx-auto mt-28 w-full max-w-6xl px-5 pb-16 sm:px-8 min-[1380px]:mt-0">
        <div className="relative">
          <ul className="grid grid-flow-row gap-x-5 gap-y-7 sm:grid-cols-2">
            {projects.map((project) => (
              <li key={project.title}>
                <ProjectCard props={project} />
              </li>
            ))}
          </ul>

          <div
            aria-hidden="true"
            className="project-note absolute right-0 top-0 flex justify-end"
          >
            <span
              className={`project-note-label mr-[-10px] mt-[-27px] text-muted ${indieFlower.className}`}
            >
              Click me for
              <br /> more info!
            </span>
            <Image
              src={swirlArrow}
              alt=""
              className="project-note-arrow dark:invert"
            />
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default ProjectsSection;
