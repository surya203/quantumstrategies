const steps = [
  {
    n: "01",
    title: "Discover",
    body: "We start with a structured discovery — understanding your customers, operations and the commercial outcome you need. No assumptions, no templates.",
  },
  {
    n: "02",
    title: "Design",
    body: "Strategy, experience and visual design come together in a clear blueprint. You see exactly what we're building and how it will perform before code is written.",
  },
  {
    n: "03",
    title: "Build",
    body: "Senior engineers deliver in disciplined sprints with weekly demos. The platform is built on a stack chosen for reliability, security and long-term maintainability.",
  },
  {
    n: "04",
    title: "Launch & Support",
    body: "We handle migration, training and a measured rollout — then stay with you. Managed support, performance monitoring and a clear roadmap for what comes next.",
  },
];

export function Process() {
  return (
    <section id="process" className="py-28 md:py-36">
      <div className="container-x">
        <div className="mx-auto max-w-3xl text-center">
          <div className="text-xs uppercase tracking-[0.22em] text-accent">
            How we work
          </div>
          <h2 className="mt-4 text-balance text-4xl md:text-5xl">
            A clear, considered process from{" "}
            <span className="italic text-accent">first call to launch.</span>
          </h2>
        </div>
        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <div
              key={s.n}
              className="group relative rounded-2xl hairline bg-background p-7 transition-all hover:-translate-y-1 hover:shadow-[0_24px_60px_-30px_rgba(15,23,42,0.35)]"
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-3xl text-accent">{s.n}</span>
                <span className="h-10 w-10 rounded-full hairline grid place-items-center text-muted-foreground transition-colors group-hover:bg-gold group-hover:text-gold-foreground">
                  →
                </span>
              </div>
              <h3 className="mt-6 font-display text-xl text-ink">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {s.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
