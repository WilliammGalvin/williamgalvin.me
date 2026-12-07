"use client";

import { FaBook, FaGithub } from "react-icons/fa";
import { motion } from "framer-motion";
import type { ProjectData } from "./sections/ProjectsSection";
import LinkButton from "./LinkButton";

const projectCategories: { tag: string; title: string; hex: string }[] = [
  { tag: "web", title: "Web Development", hex: "#bddeff" },
  { tag: "mobile", title: "Mobile Application", hex: "#ffcb99" },
  { tag: "c-plus-plus", title: "C++ Development", hex: "#a8c9a5" },
  { tag: "c", title: "C Development", hex: "#ffe7b9" },
  { tag: "rust", title: "Rust Development", hex: "#d7b4f3" },
  { tag: "desktop", title: "Desktop Application", hex: "#f1a7a3" },
  { tag: "go", title: "Go Development", hex: "#b3e5fc" },
  { tag: "java", title: "Java Development", hex: "#ffcc80" },
  { tag: "other", title: "Other Development", hex: "#e0e0e0" },
];

const getInitials = (title: string) => {
  const initials = title
    .replace(/[^a-zA-Z0-9 ]/g, " ")
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word[0])
    .join("")
    .slice(0, 3)
    .toUpperCase();

  return initials || title.slice(0, 2).toUpperCase();
};

const ProjectCard = ({ props }: { props: ProjectData }) => {
  const category = projectCategories.find((c) => c.tag === props.category);

  return (
    <motion.div
      className="relative flex h-full flex-col justify-between rounded-sm border-2 border-line bg-surface p-5 shadow-hard-sm transition-shadow hover:shadow-hard sm:p-6"
      whileHover={{
        borderRadius: "12px",
        y: -2,
      }}
      transition={{ duration: 0.2 }}
    >
      <div>
        <div
          className="project-cover relative mb-5 h-24 overflow-hidden border border-line/20 bg-surface-muted"
          aria-hidden="true"
        >
          <div className="project-cover-grid absolute inset-0" />
          <div
            className="absolute -right-6 -top-12 size-32 rounded-full opacity-60 blur-2xl"
            style={{ backgroundColor: category?.hex ?? "#d4d4d4" }}
          />
          <span className="absolute left-3 top-3 font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
            {category?.title ?? "Project"}
          </span>
          <span className="absolute bottom-2 left-3 font-mono text-2xl font-semibold leading-none tracking-tighter text-ink/70">
            {getInitials(props.title)}
          </span>
          <span className="absolute bottom-2 right-3 font-mono text-xs text-muted">
            ↗
          </span>
        </div>

        <span className="mb-2 block font-semibold">{props.title}</span>
        <p className="max-w-[550px] text-sm leading-relaxed text-muted sm:text-base">
          {props.description}
        </p>
      </div>

      <div className="mt-8">
        <ul className="mb-5 flex flex-wrap gap-2">
          {props.tags.map((tag) => {
            return (
              <li
                key={tag}
                className="rounded-full border border-line/50 bg-surface-muted px-[11px] py-0.5 text-xs text-muted"
              >
                {tag}
              </li>
            );
          })}
        </ul>

        <div className="flex flex-wrap gap-3">
          {props.url && <LinkButton href={props.url}>View Link</LinkButton>}

          {props.docsUrl && (
            <LinkButton href={props.docsUrl}>
              <span className="flex items-center gap-x-3">
                <FaBook aria-hidden="true" />
                Docs
              </span>
            </LinkButton>
          )}

          {props.githubUrl && (
            <LinkButton href={props.githubUrl}>
              <span className="flex items-center gap-x-3">
                <FaGithub aria-hidden="true" />
                GitHub
              </span>
            </LinkButton>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
