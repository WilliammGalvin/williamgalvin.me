"use client";

import { Variants, motion } from "framer-motion";
import { FiArrowRight, FiMenu } from "react-icons/fi";
import { useState } from "react";
import ThemeToggle from "./ThemeToggle";

type NavLinks = {
  title: string;
  component: React.ReactNode;
}[];

const Navbar = ({
  links,
  isSelected,
  changeLinkByIndex,
  isMobile,
}: {
  links: NavLinks;
  isSelected: (index: number) => boolean;
  changeLinkByIndex: (index: number) => void;
  isMobile: () => boolean;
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
        className={`fixed inset-0 z-10 bg-black ${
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

      <nav className="sticky top-0 left-0 z-20 flex h-16 w-full items-center justify-between border-b-2 border-line bg-canvas/85 px-5 backdrop-blur-md sm:px-8">
        <button
          type="button"
          onClick={() => changeLinkByIndex(0)}
          className="text-base font-semibold tracking-tight transition-colors hover:text-accent"
        >
          William Galvin
        </button>

        <div className="flex items-center gap-x-4">
          {isMobile() ? (
            <>
              <ThemeToggle />
              <MobileNavOptions
                {...{
                  links,
                  changeLinkByIndex,
                  isDropdownOpen,
                  toggleDropdown,
                  isSelected,
                }}
              />
            </>
          ) : (
            <>
              <FullNavOptions {...{ links, changeLinkByIndex, isSelected }} />
              <ThemeToggle />
            </>
          )}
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
    <motion.ul layout className="flex items-center gap-x-7">
      {links.map((link, i) => {
        return (
          <li key={i} className="relative">
            <motion.button
              type="button"
              onClick={() => changeLinkByIndex(i)}
              aria-current={isSelected(i) ? "page" : undefined}
              className={`relative text-sm transition-colors ${
                isSelected(i)
                  ? "font-semibold text-ink"
                  : "text-muted hover:text-ink"
              }`}
            >
              {link.title}
            </motion.button>

            {isSelected(i) && (
              <motion.div
                layoutId="navLinkSelected"
                className="absolute left-1/2 -translate-x-1/2 size-[6px] rounded-full bg-accent"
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
  const onMobileLinkClicked = (index: number) => {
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
        className="flex size-10 items-center justify-center rounded-full border-2 border-line bg-surface text-ink transition-colors hover:bg-surface-muted"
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
            <li key={i}>
              <motion.button
                type="button"
                onClick={() => onMobileLinkClicked(i)}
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
              </motion.button>
            </li>
          );
        })}
      </motion.ul>
    </>
  );
};

export type { NavLinks };
export default Navbar;
