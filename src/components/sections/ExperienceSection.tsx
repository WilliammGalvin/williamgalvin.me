import SectionWrapper from "../SectionWrapper";

type Role = {
  title: string;
  org: string;
  team: string;
  location: string;
  dates: string;
  context: string;
  bullets: { heading: string; body: string }[];
};

const roles: Role[] = [
  {
    title: "Software Developer Intern",
    org: "RBC Capital Markets",
    team: "Quantitative Technology Services — Central Risk Book Team",
    location: "Toronto, ON",
    dates: "May – August 2026",
    context:
      "My team develops the technology for the bank's designated market making desk on Canadian equities and ETFs.",
    bullets: [
      {
        heading: "Cross-system fill reconciliation",
        body: "Built a Polars pipeline over two kdb+ tables reconciling executed fills from the desk's ultra-high-frequency trading system against the drop copies recorded by the strategy system that instructed them. The two desync on ungraceful shutdown of either side, and the gap has to be closed by hand with paper fills. A continuous intraday monitor flags and localizes one-sided breaks within two minutes, replacing manual discovery and cutting the time to get both systems back in sync. Runs in production every trading day.",
      },
      {
        heading: "Launcher and release pipeline for a Qt/C++ trading GUI",
        body: "Replaced a manual build-and-copy deployment — hand-building the GUI and dropping the executable on a shared drive — with a Qt/C++ launcher that checks the GitHub Enterprise Releases API on every start and runs the latest build from a local version cache, with pinned rollback and opt-in prereleases. Backed by a PowerShell release pipeline automating versioning, prerelease promotion to production, and setLatest tag management.",
      },
      {
        heading: "Build system and test coverage for the trading GUI",
        body: "Authored the CMake build system for the GUI traders use to control live market-making strategies, restructuring it into a monorepo with proper shared-dependency resolution. Wrote its full unit test suite and developer documentation so the desk could extend and maintain it after handoff.",
      },
      {
        heading: "Log compression for long-term retention",
        body: "Cut compressed trading-system logs by a further 20.9% on top of gzip across a seven-year retention archive, using frequency analysis to select key tuples for substitution. Output stays human-readable and rehydrates to a byte-exact MD5 match.",
      },
      {
        heading: "DMM compliance reporting",
        body: "Rewrote a legacy Java reporter producing the desk's designated market maker securities report, against revised requirements for end-of-day book handling and restricted symbols. Replaced per-run scratch-table repopulation and a monolithic query with a pipeline that reads exchange-published files and database tables into separate frames, normalizes each independently, and joins into a persistent securities table — reducing report generation to a single join against the security master.",
      },
      {
        heading: "Operations automation",
        body: "Built an IMAP IDLE inbox monitor with config-driven parsers, missing-message alerting, and session recovery across the trading day. Modernized the UHF trading-parameter downloader from Bash into configurable Python.",
      },
    ],
  },
];

const ExperienceSection = () => {
  return (
    <SectionWrapper
      title={{
        eyebrow: "02 / Experience",
        header: "Experience",
        description:
          "Production work on a market-making desk — trading systems, release infrastructure, and the tooling around them.",
      }}
      className="flex flex-col items-center"
    >
      <div className="w-full max-w-[900px] space-y-6 px-5 pb-16 sm:px-8">
        {roles.map((role, i) => (
          <article
            key={i}
            className="rounded-sm border-2 border-line bg-surface p-6 shadow-hard-sm sm:p-8"
          >
            <header className="mb-6 border-b-2 border-line/20 pb-5">
              <div className="flex flex-col gap-y-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="text-lg font-semibold">{role.title}</h3>
                <span className="whitespace-nowrap text-sm text-muted">
                  {role.dates}
                </span>
              </div>
              <div className="mt-1 flex flex-col gap-y-1 sm:flex-row sm:items-baseline sm:justify-between">
                <span className="text-base">
                  {role.org}
                  <span className="text-muted"> · {role.team}</span>
                </span>
                <span className="whitespace-nowrap text-sm text-muted">
                  {role.location}
                </span>
              </div>
              <p className="mt-4 text-sm italic leading-relaxed text-muted">
                {role.context}
              </p>
            </header>

            <ul className="space-y-6">
              {role.bullets.map((bullet, i2) => (
                <li key={i2}>
                  <span className="mb-1 block font-semibold">
                    {bullet.heading}
                  </span>
                  <p className="text-sm leading-relaxed text-muted">
                    {bullet.body}
                  </p>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default ExperienceSection;
