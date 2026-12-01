const SectionWrapper = ({
  children,
  className,
  title,
}: {
  children?: React.ReactNode;
  className?: string;
  title?: { eyebrow?: string; header: string; description: string };
}) => {
  return (
    <div className={`relative flex-1 ${className ?? ""}`}>
      {title && (
        <div className="mx-auto flex max-w-3xl flex-col items-center px-5 pb-12 pt-14 text-center sm:px-8 sm:pb-16 sm:pt-20">
          {title.eyebrow && (
            <p className="mb-4 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.28em] text-muted">
              <span className="size-1.5 rounded-full bg-accent" />
              {title.eyebrow}
            </p>
          )}

          <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            {title.header}
          </h2>

          <p className="mt-4 max-w-[560px] text-pretty text-sm leading-relaxed text-muted sm:text-base">
            {title.description}
          </p>
        </div>
      )}

      {children}
    </div>
  );
};

export default SectionWrapper;
