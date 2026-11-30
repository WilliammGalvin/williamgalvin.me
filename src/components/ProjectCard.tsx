"use client";

import { FaGithub } from "react-icons/fa";
import { motion } from "framer-motion";
import type { ProjectData } from "./sections/ProjectsSection";
import useScreen from "@/hooks/useScreen";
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

const ProjectCard = ({ props }: { props: ProjectData }) => {
  const { isMobile } = useScreen(375);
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
      {category && !isMobile() && (
        <div
          className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-line px-3 py-[2px] text-xs font-medium text-neutral-900"
          style={{
            backgroundColor: category.hex,
          }}
        >
          {category.title}
        </div>
      )}

      <div className="mb-10">
        <span className="mb-2 block font-semibold">{props.title}</span>
        <p className="max-w-[550px] text-sm leading-relaxed text-muted sm:text-base">
          {props.description}
        </p>
      </div>

      <div>
        <ul className="mb-5 flex flex-wrap gap-2">
          {props.tags.map((tag, i) => {
            return (
              <li
                key={i}
                className="rounded-full border border-line/50 bg-surface-muted px-[11px] py-0.5 text-xs text-muted"
              >
                {tag}
              </li>
            );
          })}
        </ul>

        {props.url && <LinkButton href={props.url}>View Link</LinkButton>}

        {props.githubUrl && (
          <LinkButton href={props.githubUrl}>
            <span className="flex items-center gap-x-3">
              <FaGithub aria-hidden="true" />
              GitHub
            </span>
          </LinkButton>
        )}
      </div>
    </motion.div>
  );
};

export default ProjectCard;
