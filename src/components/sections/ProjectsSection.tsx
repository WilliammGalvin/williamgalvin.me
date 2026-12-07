"use client";

import { useMemo, useState } from "react";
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
  docsUrl?: string;
  tags: string[];
  category: string;
};

const indieFlower = Indie_Flower({ weight: "400", subsets: ["latin"] });
const projects: ProjectData[] = projectData;

const ProjectsSection = () => {
  const [query, setQuery] = useState("");

  const filteredProjects = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) {
      return projects;
    }
    return projects.filter((project) => {
      const haystack =
        `${project.title} ${project.description} ${project.tags.join(" ")}`.toLowerCase();
      return normalizedQuery
        .split(/\s+/)
        .every((word) => haystack.includes(word));
    });
  }, [query]);

  return (
    <SectionWrapper
      title={{
        eyebrow: "06 / Projects",
        header: "What I've made",
        description:
          "A mix of systems work and tools built to understand how things work underneath — compilers, emulators, allocators, and low-latency infrastructure, alongside some production web work.",
      }}
    >
      <div className="mx-auto mt-6 w-full max-w-6xl px-5 pb-16 sm:px-8">
        <div className="sticky top-2 z-10 mx-auto w-full max-w-md">
          <div className="flex items-center gap-2 rounded-full border-2 border-line bg-surface/80 py-2 pl-4 pr-2 shadow-hard-sm backdrop-blur-md">
            <label htmlFor="project-search" className="sr-only">
              Search projects
            </label>
            <span
              aria-hidden="true"
              className="pointer-events-none shrink-0 text-muted"
            >
              ⌕
            </span>
            <input
              id="project-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search projects…"
              autoComplete="off"
              className="min-w-0 flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-muted/70 [&::-webkit-search-cancel-button]:hidden"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="shrink-0 rounded-full bg-surface-muted px-2 py-0.5 text-sm leading-none text-muted hover:text-ink"
              >
                ×
              </button>
            )}
          </div>
        </div>

        <p
          aria-live="polite"
          className="mt-3 text-center font-mono text-xs text-muted"
        >
          Showing {filteredProjects.length} of {projects.length} projects
        </p>

        <div className="relative mt-20 min-[1380px]:mt-16">
          {filteredProjects.length > 0 ? (
            <ul className="grid grid-flow-row gap-x-5 gap-y-7 sm:grid-cols-2">
              {filteredProjects.map((project) => (
                <li key={project.title}>
                  <ProjectCard props={project} />
                </li>
              ))}
            </ul>
          ) : (
            <div className="rounded-sm border-2 border-dashed border-line/40 bg-surface px-6 py-16 text-center">
              <p className="font-semibold">No projects match that search</p>
              <p className="mx-auto mt-2 max-w-sm text-sm text-muted">
                Try a different search term to see more work.
              </p>
              <button
                type="button"
                onClick={() => setQuery("")}
                className="mt-6 inline-flex items-center rounded-xl border-2 border-line bg-surface px-5 py-1.5 text-sm font-medium text-ink shadow-hard-sm transition-colors hover:bg-ink hover:text-canvas"
              >
                Clear search
              </button>
            </div>
          )}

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
