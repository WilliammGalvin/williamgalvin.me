import SectionWrapper from "../SectionWrapper";

const coursework = [
  "Theory of Computation",
  "Computer Architecture",
  "Operating Systems Analysis & Design",
  "Data Structures & Algorithms",
  "Programming Languages",
  "Software Design",
  "Linear Algebra",
  "Statistics for Data Science",
];

const stack: { title: string; note: string; items: string[] }[] = [
  {
    title: "Primary",
    note: "Day to day, in production and in personal work.",
    items: ["C++", "Python", "Java"],
  },
  {
    title: "Working",
    note: "Built and shipped projects in these.",
    items: ["TypeScript", "C", "Go", "Rust", "OCaml"],
  },
  {
    title: "Tools & systems",
    note: "",
    items: [
      "Linux",
      "kdb+ / q",
      "SQL",
      "Polars",
      "Bash",
      "CMake",
      "Qt",
      "LLVM",
      "Git",
      "React / Next.js",
    ],
  },
];

const AboutSection = () => {
  return (
    <SectionWrapper
      title={{
        eyebrow: "03 / Background",
        header: "Background",
        description:
          "Where I study, what I've worked with, and what I'm available for.",
      }}
      className="flex flex-col items-center"
    >
      <div className="w-full max-w-[1000px] px-5 pb-16 sm:px-8">
        <div className="grid grid-cols-1 items-start gap-5 md:grid-cols-2">
          <div className="space-y-5">
            <Card title="Education">
              <p className="font-medium">
                Honours Bachelor of Computer Science (Mobile Computing)
              </p>
              <p className="mt-1 text-sm text-muted">
                Sheridan College, Oakville, ON · Graduating December 2027
              </p>
              <p className="mb-2 mt-5 text-sm font-medium">
                Relevant coursework
              </p>
              <ul className="flex flex-wrap gap-2 text-sm">
                {coursework.map((course, i) => (
                  <li
                    key={i}
                    className="border border-line/40 bg-surface-muted px-2 py-0.5 text-muted"
                  >
                    {course}
                  </li>
                ))}
              </ul>
            </Card>

            <Card
              title="Availability"
              className="border-l-4 border-l-accent"
            >
              <p className="text-sm leading-relaxed text-muted">
                Open to Summer 2027 internships in systems and trading
                infrastructure.
              </p>
            </Card>
          </div>

          <Card title="Technologies">
            <div className="space-y-7">
              {stack.map((group, i) => (
                <div key={i}>
                  <div className="flex items-baseline justify-between gap-x-4">
                    <span className="font-medium">{group.title}</span>
                    {group.note && (
                      <span className="text-right text-xs text-muted">
                        {group.note}
                      </span>
                    )}
                  </div>
                  <hr className="mb-3 mt-2 h-px w-full border-0 bg-line/20" />
                  <ul className="flex flex-wrap gap-2 text-sm">
                    {group.items.map((item, i2) => (
                      <li
                        key={i2}
                        className="border border-line/50 bg-surface-muted px-2 py-0.5 text-ink"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </SectionWrapper>
  );
};

const Card = ({
  title,
  className,
  children,
}: {
  title: string;
  className?: string;
  children?: React.ReactNode;
}) => {
  return (
    <div
      className={`flex flex-col rounded-sm border-2 border-line bg-surface p-6 shadow-hard-sm ${className ?? ""}`}
    >
      <span className="mb-4 font-semibold">{title}</span>
      <div>{children}</div>
    </div>
  );
};

export default AboutSection;
