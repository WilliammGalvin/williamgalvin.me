"use client";

import { motion } from "framer-motion";
import { FiArrowRight, FiArrowUpRight } from "react-icons/fi";
import ProjectButton from "../ProjectButton";
import NameCube from "../NameCube";
import SectionWrapper from "../SectionWrapper";
import projectData from "../../../public/projects.json";
import type { ProjectData } from "./ProjectsSection";

const projects: ProjectData[] = projectData;
const featuredTitles = ["ull-benchmarking", "Cherry Compiler", "Apollo"];

const featuredProjects = featuredTitles
  .map((title) => projects.find((project) => project.title === title))
  .filter((project): project is ProjectData => Boolean(project));

const HomeSection = ({
  changeLinkByTitle,
}: {
  changeLinkByTitle: (title: string) => void;
}) => {
  return (
    <SectionWrapper className="px-5 sm:px-8">
      <div className="mx-auto w-full max-w-6xl pb-20">
        <div className="grid items-center gap-12 pt-10 min-[900px]:grid-cols-[1.08fr_0.92fr] min-[900px]:gap-16 min-[900px]:pt-20">
          <motion.div
            initial={{
              opacity: 0,
              y: 10,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.45,
              ease: "easeInOut",
            }}
          >
            <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.28em] text-muted">
              <span className="size-1.5 rounded-full bg-accent" />
              Systems / Trading / Compilers
            </p>

            <h1 className="mt-5 text-balance text-6xl font-semibold leading-[0.92] tracking-[-0.055em] sm:text-7xl lg:text-8xl">
              William
              <br />
              <span className="text-muted">Galvin</span>
              <span className="text-accent">.</span>
            </h1>

            <h2 className="mt-6 text-lg font-medium tracking-tight text-muted sm:text-xl">
              Systems Developer<span className="text-accent">.</span>
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
              I build trading systems, compilers, and the performance tooling
              underneath them. Currently at{" "}
              <span className="font-semibold text-ink">
                RBC Capital Markets
              </span>
              , working on Canada&apos;s designated market-making desk.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <ProjectButton
                goToProject={() => changeLinkByTitle("projects")}
              />
              <a
                href="#contact"
                onClick={(event) => {
                  event.preventDefault();
                  changeLinkByTitle("contact");
                }}
                className="group inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold text-muted transition-colors hover:text-ink"
              >
                Get in touch
                <FiArrowRight
                  className="transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>

            <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-line/20 bg-surface px-3.5 py-1.5 text-xs font-medium text-muted">
              <span className="size-1.5 rounded-full bg-accent" />
              Open to Summer 2027 internships
            </div>
          </motion.div>

          <motion.div
            className="relative"
            initial={{
              opacity: 0,
              y: 10,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.5,
              delay: 0.1,
              ease: "easeInOut",
            }}
          >
            <div
              className="relative mb-4 hidden h-[190px] overflow-hidden rounded-sm border-2 border-line bg-surface shadow-hard-sm min-[1100px]:flex"
              aria-hidden="true"
            >
              <div className="project-cover-grid absolute inset-0 opacity-40" />
              <span className="absolute left-4 top-3 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                Identity / 001
              </span>
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 scale-[0.45]">
                <NameCube />
              </div>
              <span className="absolute bottom-3 right-4 font-mono text-[10px] text-muted">
                always rotating
              </span>
            </div>

            <div className="overflow-hidden rounded-sm border-2 border-line bg-surface shadow-hard">
              <div className="flex items-center gap-2 border-b-2 border-line/20 px-4 py-3">
                <span className="size-2 rounded-full bg-accent" />
                <span className="size-2 rounded-full bg-line/30" />
                <span className="size-2 rounded-full bg-line/20" />
                <span className="ml-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                  william@portfolio
                </span>
              </div>

              <div className="space-y-5 p-5 font-mono text-xs leading-relaxed sm:text-[13px]">
                <div>
                  <p className="text-muted">
                    <span className="text-accent">$</span> whoami
                  </p>
                  <p className="mt-1 text-ink">
                    william — systems developer
                  </p>
                </div>

                <div>
                  <p className="text-muted">
                    <span className="text-accent">$</span> currently
                  </p>
                  <p className="mt-1 text-ink">RBC Capital Markets</p>
                  <p className="text-muted">market-making tooling</p>
                </div>

                <div>
                  <p className="text-muted">
                    <span className="text-accent">$</span> focus
                  </p>
                  <p className="mt-1 text-ink">
                    trading systems · compilers · performance
                  </p>
                </div>

                <div>
                  <p className="text-muted">
                    <span className="text-accent">$</span> status
                  </p>
                  <p className="mt-1 flex items-center gap-2 text-ink">
                    <span className="size-1.5 rounded-full bg-accent" />
                    open to summer 2027
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <section
          aria-labelledby="featured-work"
          className="mt-16 border-t-2 border-line/20 pt-8 sm:mt-20"
        >
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.28em] text-muted">
                <span className="size-1.5 rounded-full bg-accent" />
                Selected work
              </p>
              <h2
                id="featured-work"
                className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl"
              >
                Things I&apos;ve built
              </h2>
            </div>

            <a
              href="#projects"
              onClick={(event) => {
                event.preventDefault();
                changeLinkByTitle("projects");
              }}
              className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-muted transition-colors hover:text-ink"
            >
              All projects
              <FiArrowRight
                className="transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </div>

          <ul className="mt-6 grid gap-4 sm:grid-cols-3">
            {featuredProjects.map((project, index) => {
              const href = project.githubUrl ?? project.url ?? "#projects";
              const isExternal = Boolean(project.githubUrl ?? project.url);
              const tags = project.tags.slice(0, 3);

              return (
                <li key={project.title}>
                  <a
                    href={href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    className="group flex h-full flex-col justify-between rounded-sm border-2 border-line bg-surface p-5 shadow-hard-sm transition-transform hover:-translate-y-1"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                        {String(index + 1).padStart(2, "0")} / Featured
                      </span>
                      <FiArrowUpRight
                        className="text-accent"
                        aria-hidden="true"
                      />
                    </div>

                    <div className="mt-8">
                      <h3 className="font-semibold">{project.title}</h3>
                      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
                        {project.description}
                      </p>
                    </div>

                    <ul className="mt-4 flex flex-wrap gap-1.5">
                      {tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-full border border-line/40 px-2 py-0.5 text-[10px] text-muted"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </a>
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </SectionWrapper>
  );
};

export default HomeSection;
