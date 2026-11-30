"use client";

import { FiArrowRight } from "react-icons/fi";

const ProjectButton = ({ goToProject }: { goToProject: () => void }) => {
  return (
    <button
      type="button"
      onClick={goToProject}
      className="inline-flex items-center gap-x-2 rounded-lg bg-surface-muted px-5 py-2 text-sm font-semibold text-ink transition-colors hover:bg-surface hover:text-accent"
    >
      See my projects
      <FiArrowRight aria-hidden="true" />
    </button>
  );
};

export default ProjectButton;
