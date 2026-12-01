"use client";

import Navbar, { NavLinks } from "@/components/Navbar";
import AboutSection from "@/components/sections/AboutSection";
import ArticlesSection from "@/components/sections/ArticlesSection";
import ContactSection from "@/components/sections/ContactSection";
import HomeSection from "@/components/sections/HomeSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import LeadershipSection from "@/components/sections/LeadershipSection";
import useNav from "@/hooks/useNav";
import { motion, useReducedMotion } from "framer-motion";

const linkTitles: string[] = [
  "Home",
  "Experience",
  "About",
  "Leadership",
  "Articles",
  "Projects",
  "Contact",
];

export default function Home() {
  const {
    isSelected,
    getCurrentLinkIndex,
    getLastSelectedIndex,
    changeLinkByIndex,
    changeLinkByTitle,
  } = useNav(linkTitles);

  const shouldReduceMotion = useReducedMotion();

  const linkComponents: React.ReactNode[] = [
    <HomeSection key="home" {...{ changeLinkByTitle }} />,
    <ExperienceSection key="experience" />,
    <AboutSection key="about" />,
    <LeadershipSection key="leadership" />,
    <ArticlesSection key="articles" />,
    <ProjectsSection key="projects" />,
    <ContactSection key="contact" />,
  ];

  const getNavLinks = (): NavLinks => {
    return linkTitles.map((linkTitle, i) => {
      return {
        title: linkTitle,
        href: `#${linkTitle.toLowerCase()}`,
        component: linkComponents[i],
      };
    });
  };

  const getSectionAnimationDuration = (): number => {
    return (
      0.1 * Math.abs(getLastSelectedIndex() - getCurrentLinkIndex()) + 0.45
    );
  };

  return (
    <main className="page-grid relative flex min-h-dvh flex-col bg-canvas text-sm text-ink sm:text-base">
      <Navbar
        links={getNavLinks()}
        {...{ isSelected, changeLinkByIndex }}
      />

      <div className="relative flex-1 overflow-x-hidden">
        <motion.ul
          className="absolute inset-0 grid max-h-full grid-flow-col"
          animate={{
            transform: `translateX(-${getCurrentLinkIndex() * 100}vw)`,
          }}
          transition={{
            duration: shouldReduceMotion ? 0 : getSectionAnimationDuration(),
            ease: "circInOut",
          }}
        >
          {linkComponents.map((comp, i) => {
            const isActive = i === getCurrentLinkIndex();

            return (
              <li
                key={i}
                id={linkTitles[i].toLowerCase()}
                aria-hidden={!isActive}
                ref={(node) => {
                  if (!node) return;
                  if (isActive) node.removeAttribute("inert");
                  else node.setAttribute("inert", "");
                }}
                className="no-scrollbar flex h-full w-screen max-w-screen overflow-x-hidden overflow-y-auto"
              >
                {comp}
              </li>
            );
          })}
        </motion.ul>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-16 bg-gradient-to-t from-canvas via-canvas/60 to-transparent min-[800px]:hidden"
        />
      </div>
    </main>
  );
}
