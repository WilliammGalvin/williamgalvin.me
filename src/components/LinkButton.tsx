"use client";

import { useAnimate } from "framer-motion";
import Link from "next/link";
import { motion } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";

const LinkButton = ({
  href,
  children,
}: {
  href: string;
  children?: React.ReactNode;
}) => {
  const [scope, animate] = useAnimate();

  return (
    <Link
      onMouseEnter={(_) => {
        animate(scope.current, {
          marginLeft: ["0", "10px"],
        });
      }}
      onMouseLeave={(_) => {
        animate(scope.current, {
          marginLeft: ["10px", "0"],
        });
      }}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-x-6 rounded-xl border-2 border-line bg-surface py-1.5 pl-7 pr-4 text-sm font-medium text-ink shadow-hard-sm transition-colors hover:bg-ink hover:text-canvas sm:text-base"
    >
      {children}

      <motion.div ref={scope}>
        <FiArrowRight aria-hidden="true" />
      </motion.div>
    </Link>
  );
};

export default LinkButton;
