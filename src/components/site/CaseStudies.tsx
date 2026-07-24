import { SectionHeader } from "@/components/site/SectionHeader";

const cases = [
  {
    sector: "Healthcare",
    title: "A unified appointment & patient management platform",
    body: "Replaced four disconnected tools with a single platform handling bookings, patient records and clinician scheduling — reducing admin time by an estimated 38%.",
    metric: "38% less admin",
  },
  {
    sector: "Education",
    title: "AI-powered learning programme for school students",
    body: "Designed and rolled out an age-tiered AI curriculum, supporting cohorts of students with practical projects, assessments and progress analytics.",
    metric: "Multi-cohort rollout",
  },
  {
    sector: "Hospitality",
    title: "End-to-end restaurant operations application",
    body: "A digital ordering, customer management and operations platform tailored to a multi-site restaurant group, integrated with their existing POS.",
    metric: "Multi-site live",
  },
];

export function CaseStudies() {
  return (
    <section className="section-pad">
      <div className="container-x">
        <SectionHeader
          id="work"
          title="Selected work"
          headline={
            <>
              Real platforms,{" "}
              <span className="italic text-accent">running every day.</span>
            </>
          }
          description="A snapshot of recent engagements across the sectors we work in. Detailed case studies are available on request."
        />
        <div className="section-gap grid gap-6 lg:grid-cols-3">
          {cases.map((c) => (
            <article
              key={c.title}
              className="group flex flex-col rounded-3xl hairline bg-background p-7 transition-all hover:-translate-y-1 hover:shadow-[0_28px_60px_-30px_rgba(15,23,42,0.3)]"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-secondary px-3 py-1 text-xs text-secondary-foreground">
                  {c.sector}
                </span>
                <span className="font-display text-sm text-gold">
                  {c.metric}
                </span>
              </div>
              <h3 className="mt-6 font-display text-2xl text-ink">{c.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                {c.body}
              </p>
              <a
                href="#contact"
                className="mt-6 inline-flex items-center gap-2 text-sm text-accent transition-colors hover:text-ink"
              >
                Request the engagement note
                <span className="transition-transform group-hover:translate-x-1">
                  →
                </span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
