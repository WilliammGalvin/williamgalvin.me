import SectionWrapper from "../SectionWrapper";

type Entry = {
  role: string;
  org: string;
  location: string;
  dates: string;
  points: string[];
};

const entries: Entry[] = [
  {
    role: "Founder & Lead Organizer",
    org: "Sheridan Datathon",
    location: "Mississauga, ON",
    dates: "November 2025",
    points: [
      "Founded and ran Sheridan's first datathon, themed on the UN Sustainability Goals, drawing 200+ participants.",
      "Led 30+ organizers and 9 mentors, raised $6.8k in sponsorship, and owned execution end to end — venue, competition design, judging, website, and registration.",
    ],
  },
  {
    role: "Hackathon Lead",
    org: "Google Developer Group, Sheridan",
    location: "Oakville, ON",
    dates: "June 2025 – Present",
    points: [
      "Plan and run GDG hackathons, and delivered a workshop on language processing fundamentals to 25+ students.",
    ],
  },
];

const LeadershipSection = () => {
  return (
    <SectionWrapper
      title={{
        eyebrow: "04 / Leadership",
        header: "Leadership",
        description:
          "Events and communities I've built and helped run at Sheridan.",
      }}
      className="flex flex-col items-center"
    >
      <div className="grid w-full max-w-[1000px] grid-cols-1 items-start gap-5 px-5 pb-16 sm:px-8 md:grid-cols-2">
        {entries.map((entry, i) => (
          <article
            key={i}
            className="rounded-sm border-2 border-line bg-surface p-6 shadow-hard-sm"
          >
            <div className="flex flex-col gap-y-1 sm:flex-row sm:items-baseline sm:justify-between">
              <h3 className="font-semibold">{entry.role}</h3>
              <span className="whitespace-nowrap text-sm text-muted">
                {entry.dates}
              </span>
            </div>
            <div className="mb-5 mt-1 flex flex-col gap-y-1 sm:flex-row sm:items-baseline sm:justify-between">
              <span className="text-sm">{entry.org}</span>
              <span className="whitespace-nowrap text-sm text-muted">
                {entry.location}
              </span>
            </div>
            <ul className="ml-4 list-disc space-y-2 text-sm leading-relaxed text-muted marker:text-accent">
              {entry.points.map((point, i2) => (
                <li key={i2}>{point}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default LeadershipSection;
