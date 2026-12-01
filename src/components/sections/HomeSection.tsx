"use client";

import { motion } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";
import ProjectButton from "../ProjectButton";
import SectionWrapper from "../SectionWrapper";

const asciiCoffee = `⠀⠀⠀⢀⣠⡤⠶⠒⣒⣚⣛⣿⣿⣿⣿⣟⣒⠶⢶⣦⣤⡀⠀⠀⠀⠀
⠀⠀⠀⠸⢧⣶⣾⣿⣿⣿⣿⣿⣿⣶⡶⠆⠈⢙⣻⣐⣦⠿⣀⣀⣀⠀
⠀⠀⠀⢰⡀⠀⠈⠉⠉⠉⠛⠛⠛⠛⠛⠋⠹⣟⣛⡂⠀⢰⠤⠕⢜⣳
⠀⠀⠀⢸⠁⡀⠀⠀⠀⠀⠀⠀⠀⠀⠁⠢⡀⠒⣺⢃⢰⡾⠀⠀⣶⣿
⠀⠀⠀⠀⣶⢡⢀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠁⢌⣣⠇⣀⢎⡼⠃
⠀⣀⠤⣐⠺⣧⢊⠆⠀⠀⠀⠀⠀⠀⠀⢀⣇⣠⢊⡾⡟⣩⡶⣋⠁⠀
⡎⢰⠉⠀⠀⠘⢆⠪⠀⠀⠀⠀⠀⠀⣠⣾⡟⢁⣿⠏⡡⠀⢩⡂⣷⠀
⠈⠒⠷⣶⣽⣶⡶⢬⣔⣂⣠⣤⣶⣶⣶⣄⣐⣮⠤⠶⢞⣛⡽⠚⠁⠀
⠀⠀⠀⠈⠑⠋⠭⠔⠒⣶⣿⣒⣚⣛⣛⣛⡒⠾⠿⠟⠛⠉⠀⠀⠀⠀`;
const HomeSection = ({
  changeLinkByTitle,
}: {
  changeLinkByTitle: (title: string) => void;
}) => {
  return (
    <SectionWrapper className="px-5 sm:px-8">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 pb-20 pt-10 min-[900px]:grid-cols-[1.08fr_0.92fr] min-[900px]:gap-16 min-[900px]:pt-20">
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
            <span className="font-semibold text-ink">RBC Capital Markets</span>,
            working on Canada&apos;s designated market-making desk.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <ProjectButton goToProject={() => changeLinkByTitle("projects")} />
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
          className="overflow-hidden rounded-sm border-2 border-line bg-surface shadow-hard"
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
          <div className="flex items-center justify-between border-b-2 border-line/20 px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="size-2 rounded-full bg-accent" />
              <span className="size-2 rounded-full bg-line/30" />
              <span className="size-2 rounded-full bg-line/20" />
              <span className="ml-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                william@portfolio
              </span>
            </div>
            <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-accent">
              online
            </span>
          </div>

          <div
            className="ascii-screen relative flex h-[280px] items-center justify-center overflow-hidden border-b-2 border-line/20 bg-surface-muted"
            aria-hidden="true"
          >
            <div className="project-cover-grid absolute inset-0 opacity-50" />
            <div className="absolute left-1/2 top-1/2 size-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/15 blur-3xl" />
            <pre
              className="relative select-none text-center font-mono text-[13px] leading-[1.1] text-accent sm:text-[17px]"
              style={{
                filter: "drop-shadow(0 0 12px rgb(var(--accent) / 0.3))",
              }}
            >
              {asciiCoffee}
            </pre>
            <span className="absolute bottom-3 left-4 font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
              always brewing
            </span>
            <span className="absolute bottom-2 right-4 animate-pulse font-mono text-sm text-accent">
              _
            </span>
          </div>

          <dl className="grid grid-cols-2 gap-x-6 gap-y-4 p-5 font-mono text-xs leading-relaxed">
            <div>
              <dt className="text-muted">{"// role"}</dt>
              <dd className="mt-1 text-ink">systems developer</dd>
            </div>
            <div>
              <dt className="text-muted">{"// city"}</dt>
              <dd className="mt-1 text-ink">toronto, on</dd>
            </div>
            <div>
              <dt className="text-muted">{"// currently"}</dt>
              <dd className="mt-1 text-ink">RBC Capital Markets</dd>
            </div>
            <div>
              <dt className="text-muted">{"// focus"}</dt>
              <dd className="mt-1 text-ink">trading systems</dd>
            </div>
          </dl>

          <div className="border-t-2 border-line/20 px-5 py-3 font-mono text-xs">
            <span className="text-accent">$</span>{" "}
            <span className="text-muted">status</span>{" "}
            <span className="text-ink">open to summer 2027</span>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
};

export default HomeSection;
