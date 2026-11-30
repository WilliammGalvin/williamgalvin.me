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
import useScreen from "@/hooks/useScreen";
import { motion } from "framer-motion";

export default function Home() {
  const linkTitles: string[] = [
    "Home",
    "Experience",
    "About",
    "Leadership",
    "Articles",
    "Projects",
    "Contact",
  ];

  const {
    isSelected,
    getCurrentLinkIndex,
    getLastSelectedIndex,
    changeLinkByIndex,
    changeLinkByTitle,
  } = useNav(linkTitles);

  const { hasWindowSizeInitalized, isMobile } = useScreen(800);

  const linkComponents: React.ReactNode[] = [
    <HomeSection key="home" {...{ changeLinkByTitle, isMobile }} />,
    <ExperienceSection key="experience" />,
    <AboutSection key="about" />,
    <LeadershipSection key="leadership" />,
    <ArticlesSection key="articles" />,
    <ProjectsSection key="projects" />,
    <ContactSection key="contact" />,
  ];

  const getNavLinks = (): NavLinks => {
    return linkTitles.map((linkTitle, i) => {
      return { title: linkTitle, component: linkComponents[i] };
    });
  };

  const getSectionAnimationDuration = (): number => {
    return (
      0.1 * Math.abs(getLastSelectedIndex() - getCurrentLinkIndex()) + 0.45
    );
  };

  return (
    hasWindowSizeInitalized() && (
      <main className="page-grid relative flex h-full min-h-screen flex-col bg-canvas text-sm text-ink sm:text-base">
        <Navbar
          links={getNavLinks()}
          {...{ isSelected, isMobile, changeLinkByIndex }}
        />

        <div className="flex-1 relative overflow-x-hidden">
          <motion.ul
            className="absolute inset-0 max-h-full grid grid-flow-col"
            animate={{
              transform: `translateX(-${getCurrentLinkIndex() * 100}vw)`,
            }}
            transition={{
              duration: getSectionAnimationDuration(),
              ease: "circInOut",
            }}
          >
            {linkComponents.map((comp, i) => {
              return (
                <li
                  key={i}
                  className="no-scrollbar flex h-full w-screen max-w-screen overflow-x-hidden overflow-y-auto"
                >
                  {comp}
                </li>
              );
            })}
          </motion.ul>
        </div>
      </main>
    )
  );
}
