"use client";

import { motion } from "framer-motion";
import ProjectButton from "../ProjectButton";
import NameCube from "../NameCube";
import SectionWrapper from "../SectionWrapper";

const HomeSection = ({
  changeLinkByTitle,
  isMobile,
}: {
  changeLinkByTitle: (title: string) => void;
  isMobile: () => boolean;
}) => {
  return (
    <SectionWrapper className="flex items-center justify-center px-5 sm:px-8">
      <div className="relative flex w-full max-w-6xl flex-col items-center justify-center gap-y-10 text-center md:flex-row md:gap-x-8 md:text-left">
        <motion.div
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            duration: 0.5,
          }}
          className="absolute-center z-0 size-[480px] rounded-full border border-line/10 bg-surface sm:size-[600px]"
        />

        <motion.div
          className="relative z-10 max-w-[520px]"
          initial={{
            opacity: 0,
            x: -6,
          }}
          animate={{
            opacity: 1,
            x: 0,
          }}
          transition={{
            duration: 0.5,
            ease: "easeInOut",
          }}
        >
          <h2 className="text-balance text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            Systems
            <br />
            Developer<span className="text-accent">.</span>
          </h2>

          <h3 className="mt-10 text-lg font-semibold sm:mt-12 sm:text-xl">
            Hi, I&apos;m William 👋
          </h3>

          <div className="mx-auto mt-4 max-w-[480px] space-y-4 text-center text-sm leading-relaxed text-muted sm:text-base md:mx-0 md:text-left">
            <p>
              Currently at{" "}
              <span className="font-semibold text-ink">
                RBC Capital Markets
              </span>
              , building tools for Canada&apos;s designated market-making desk.
            </p>

            <div>
              <p className="font-medium text-ink">
                What I&apos;m passionate about:
              </p>
              <ul className="mx-auto mt-2 inline-block list-disc space-y-1 pl-5 text-left marker:text-accent">
                <li>Trading systems</li>
                <li>Compilers and programming languages</li>
                <li>Performance optimization</li>
              </ul>
            </div>

            <p>
              Available for{" "}
              <span className="font-semibold text-ink">summer</span>{" "}
              internships.
            </p>
          </div>

          <div className="mt-8 flex justify-center md:justify-start">
            <ProjectButton goToProject={() => changeLinkByTitle("projects")} />
          </div>
        </motion.div>

        {!isMobile() && (
          <motion.div
            className="cube-container relative"
            initial={{
              scale: 0,
            }}
            animate={{
              scale: 1,
            }}
            transition={{
              duration: 0.35,
              ease: "easeInOut",
            }}
          >
            <div className="absolute-center">
              <NameCube />
            </div>
          </motion.div>
        )}
      </div>
    </SectionWrapper>
  );
};

export default HomeSection;
