"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const ContactCard = ({
  title,
  icon,
  href,
  children,
}: {
  title: string;
  icon: React.ReactNode;
  href: string;
  children?: React.ReactNode;
}) => {
  return (
    <div className="relative mx-0 sm:mx-8">
      <div
        className="absolute inset-0 z-0 translate-x-1 translate-y-1 bg-surface-muted"
        aria-hidden="true"
      />

      <motion.div
        whileHover={{
          transform: "rotateX(10deg) rotateY(3deg) translateY(-2px)",
        }}
        transition={{ duration: 0.2 }}
      >
        <Link
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="relative z-10 flex items-center gap-x-5 border-2 border-line bg-surface px-6 py-4 text-ink"
        >
          <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-surface-muted text-2xl text-accent">
            {icon}
          </span>

          <div className="flex flex-col">
            <span className="font-semibold">{title}</span>
            <span className="text-sm text-muted">{children}</span>
          </div>
        </Link>
      </motion.div>
    </div>
  );
};

export default ContactCard;
