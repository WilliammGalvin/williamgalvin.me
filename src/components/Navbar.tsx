"use client";

import { Variants, motion } from "framer-motion";
import { FiArrowRight, FiMenu } from "react-icons/fi";
import { useState } from "react";
import ThemeToggle from "./ThemeToggle";

type NavLinks = {
  title: string;
  href: string;
  component: React.ReactNode;
}[];

const Navbar = ({
  links,
  isSelected,
  changeLinkByIndex,
}: {
  links: NavLinks;
  isSelected: (index: number) => boolean;
  changeLinkByIndex: (index: number) => void;
}) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState<boolean>(false);

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const backgroundScreenVariants: Variants = {
    dim: {
      opacity: 0.55,
    },
    clear: {
      opacity: 0,
    },
  };

  return (
    <>
      <motion.div
        className={`fixed inset-0 z-10 bg-black min-[800px]:hidden ${
          isDropdownOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
        aria-hidden="true"
        onClick={toggleDropdown}
        animate={isDropdownOpen ? "dim" : "clear"}
        variants={backgroundScreenVariants}
        style={{
          scale: isDropdownOpen ? 1 : 0,
        }}
      />

      <nav
        aria-label="Primary"
        className="sticky top-0 left-0 z-20 border-b-2 border-line bg-canvas/85 backdrop-blur-md"
      >
        <div className="mx-auto grid h-16 w-full max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-x-4 px-5 sm:px-8">
          <a
            href="#home"
            onClick={(event) => {
              event.preventDefault();
              changeLinkByIndex(0);
            }}
            aria-current={isSelected(0) ? "page" : undefined}
            aria-label="William Galvin — home"
            className="col-start-1 justify-self-start transition-colors hover:text-accent"
          >
            <span className="block text-[15px] font-semibold leading-none tracking-tight">
              William Galvin
            </span>
            <span className="mt-1.5 block font-mono text-[8px] uppercase tracking-[0.22em] text-muted min-[800px]:hidden">
              Systems Developer
            </span>
          </a>

          <FullNavOptions {...{ links, changeLinkByIndex, isSelected }} />

          <div className="col-start-3 flex items-center justify-self-end gap-x-2">
            <ThemeToggle />
            <div className="min-[800px]:hidden">
              <MobileNavOptions
                {...{
                  links,
                  changeLinkByIndex,
                  isDropdownOpen,
                  toggleDropdown,
                  isSelected,
                }}
              />
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

const FullNavOptions = ({
  links,
  changeLinkByIndex,
  isSelected,
}: {
  links: NavLinks;
  changeLinkByIndex: (index: number) => void;
  isSelected: (index: number) => boolean;
}) => {
  return (
    <motion.ul
      layout
      className="col-start-2 hidden items-center gap-x-7 justify-self-center min-[800px]:flex"
    >
      {links.map((link, i) => {
        return (
          <li key={link.title} className="relative">
            <a
              href={link.href}
              onClick={(event) => {
                event.preventDefault();
                changeLinkByIndex(i);
              }}
              aria-current={isSelected(i) ? "page" : undefined}
              className={`relative text-sm transition-colors ${
                isSelected(i)
                  ? "font-semibold text-ink"
                  : "text-muted hover:text-ink"
              }`}
            >
              {link.title}
            </a>

            {isSelected(i) && (
              <motion.div
                layoutId="navLinkSelected"
                className="absolute left-1/2 size-[6px] -translate-x-1/2 rounded-full bg-accent"
                style={{
                  top: "calc(100% + 3px)",
                }}
              />
            )}
          </li>
        );
      })}
    </motion.ul>
  );
};

const MobileNavOptions = ({
  links,
  changeLinkByIndex,
  isDropdownOpen,
  toggleDropdown,
  isSelected,
}: {
  links: NavLinks;
  changeLinkByIndex: (index: number) => void;
  isDropdownOpen: boolean;
  toggleDropdown: () => void;
  isSelected: (index: number) => boolean;
}) => {
  const onMobileLinkClicked = (
    event: React.MouseEvent<HTMLAnchorElement>,
    index: number,
  ) => {
    event.preventDefault();
    toggleDropdown();
    changeLinkByIndex(index);
  };

  const dropdownVariants: Variants = {
    closed: {
      scaleY: 0,
    },
    open: {
      scaleY: 1,
      transition: {
        staggerChildren: 0.15,
        when: "beforeChildren",
      },
    },
  };

  const dropdownChildrenVariants: Variants = {
    closed: {
      opacity: 0,
      x: -20,
    },
    open: {
      opacity: 1,
      x: 0,
    },
  };

  return (
    <>
      <button
        type="button"
        onClick={toggleDropdown}
        aria-label="Toggle navigation menu"
        aria-expanded={isDropdownOpen}
        aria-controls="mobile-navigation"
        className="flex size-10 items-center justify-center rounded-full bg-surface-muted text-ink transition-colors hover:bg-surface"
      >
        <FiMenu className="text-lg" aria-hidden="true" />
      </button>

      <motion.ul
        id="mobile-navigation"
        aria-hidden={!isDropdownOpen}
        className="absolute top-full left-0 w-full origin-top space-y-2 border-b-2 border-line bg-surface p-4 shadow-hard"
        animate={isDropdownOpen ? "open" : "closed"}
        variants={dropdownVariants}
        initial={{
          scaleY: 0,
        }}
      >
        {links.map((link, i) => {
          return (
            <li key={link.title}>
              <motion.a
                href={link.href}
                onClick={(event) => onMobileLinkClicked(event, i)}
                aria-current={isSelected(i) ? "page" : undefined}
                tabIndex={isDropdownOpen ? 0 : -1}
                className={`flex w-full items-center gap-x-3 rounded-lg px-3 py-2 text-left text-base transition-colors ${
                  isSelected(i)
                    ? "bg-surface-muted font-semibold text-accent"
                    : "text-ink hover:bg-surface-muted hover:text-accent"
                }`}
                variants={dropdownChildrenVariants}
              >
                <FiArrowRight aria-hidden="true" />
                {link.title}
              </motion.a>
            </li>
          );
        })}
      </motion.ul>
    </>
  );
};

export type { NavLinks };
export default Navbar;
