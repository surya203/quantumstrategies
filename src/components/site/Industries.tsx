const items = [
  {
    title: "Healthcare & Medical",
    body: "Appointment management, daily medical workflows, patient records and surgical academic societies — designed with clinicians in mind.",
  },
  {
    title: "Education & Training",
    body: "AI School programmes, LMS and ALMS platforms for institutions, tutors and training providers needing a modern learning experience.",
  },
  {
    title: "Hospitality & Retail",
    body: "End-to-end restaurant and ordering platforms with customer management, operations dashboards and integrated marketing tools.",
  },
  {
    title: "Trades & Services",
    body: "Marketplaces connecting electricians, plumbers and skilled tradespeople with customers — built for mobile-first workflows.",
  },
  {
    title: "Research & Academia",
    body: "Online journal platforms, publication systems and structured digital archives for universities and research institutions.",
  },
  {
    title: "Enterprise & Operations",
    body: "Quotation systems, internal portals and operational platforms that bring fragmented business processes into one place.",
  },
];

export function Industries() {
  return (
    <section id="industries" className="bg-ink py-28 text-background md:py-36">
      <div className="container-x">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <div className="text-xs uppercase tracking-[0.22em] text-gold">
              Industries we serve
            </div>
            <h2 className="mt-4 text-balance text-4xl text-background md:text-5xl">
              Trusted across the sectors that{" "}
              <span className="italic text-gold">keep Australia moving.</span>
            </h2>
          </div>
          <p className="max-w-md text-background/70">
            Our work spans regulated industries and fast-moving consumer
            businesses — bringing the same discipline to both.
          </p>
        </div>

        <div className="mt-14 grid gap-px overflow-hidden rounded-3xl bg-white/10 md:grid-cols-2 lg:grid-cols-3">
          {items.map((i, idx) => (
            <div
              key={i.title}
              className="group relative bg-ink p-8 transition-colors hover:bg-[oklch(0.22_0.06_260)]"
            >
              <div className="flex items-baseline justify-between">
                <span className="font-display text-sm text-gold">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="text-xs uppercase tracking-[0.2em] text-background/40">
                  Sector
                </span>
              </div>
              <h3 className="mt-6 font-display text-2xl text-background">
                {i.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-background/65">
                {i.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
