"use client";

import SectionWrapper from "@/components/SectionWrapper";
import ProjectCard from "@/components/ProjectCard";
import { useEffect, useState } from "react";
import Image from "next/image";
import { Indie_Flower } from "next/font/google";
import swirlArrow from "../../../public/swirl_arrow.png";
import useScreen from "@/hooks/useScreen";

export type ProjectData = {
  title: string;
  description: string;
  url?: string;
  githubUrl?: string;
  tags: string[];
  category: string;
};

const indieFlower = Indie_Flower({ weight: "400", subsets: ["latin"] });

const ProjectsSection = () => {
  const [projects, setProjects] = useState<ProjectData[] | null>(null);
  const [hasError, setHasError] = useState(false);
  const { isMobile } = useScreen(1380);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await fetch("/projects.json");
        if (!res.ok) throw new Error(`Request failed: ${res.status}`);
        setProjects(await res.json());
      } catch (err) {
        console.error("Error fetching projects", err);
        setHasError(true);
      }
    };

    fetchProjects();
  }, []);

  return (
    <SectionWrapper
      title={{
        header: "What I've made",
        description:
          "A mix of systems work and tools built to understand how things work underneath — compilers, emulators, allocators, and low-latency infrastructure, alongside some production web work.",
      }}
    >
      {hasError && (
        <div className="flex justify-center px-5 pb-16">
          <p className="max-w-[500px] rounded-sm border-2 border-line bg-surface p-6 text-sm text-muted shadow-hard-sm">
            Projects couldn&apos;t load. They&apos;re all on{" "}
            <a
              href="https://github.com/WilliammGalvin"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-ink underline decoration-accent decoration-2 underline-offset-4"
            >
              GitHub
            </a>{" "}
            in the meantime.
          </p>
        </div>
      )}

      {!hasError && !projects && (
        <div className="flex justify-center pb-16">
          <span className="text-sm text-muted">Loading projects…</span>
        </div>
      )}

      {projects && (
        <div
          className={`mx-auto w-full max-w-6xl px-5 pb-16 sm:px-8 ${
            isMobile() ? "mt-28" : ""
          }`}
        >
          <div className="relative">
            <ul className="grid grid-flow-row gap-x-5 gap-y-7 sm:grid-cols-2">
              {projects.map((proj, i) => (
                <li key={i}>
                  <ProjectCard props={{ ...proj }} />
                </li>
              ))}
            </ul>

            <div
              aria-hidden="true"
              className="absolute right-0 top-0 flex justify-end"
              style={{
                transform: isMobile()
                  ? "translateY(calc(-1 * 100% - 15px))"
                  : "translateY(calc(-1 * 100% + 18px)) translateX(50%)",
              }}
            >
              <span
                className={`mr-[-10px] mt-[-27px] text-muted ${
                  isMobile() ? "text-base" : "text-lg"
                } ${indieFlower.className}`}
              >
                Click me for
                <br /> more info!
              </span>
              <Image
                src={swirlArrow}
                alt=""
                className={`dark:invert ${
                  isMobile() ? "size-[40px]" : "size-[65px]"
                }`}
                style={{
                  transform: isMobile()
                    ? "rotateY(180deg) rotateZ(50deg)"
                    : "rotateY(180deg) rotateZ(30deg)",
                }}
              />
            </div>
          </div>
        </div>
      )}
    </SectionWrapper>
  );
};

export default ProjectsSection;
