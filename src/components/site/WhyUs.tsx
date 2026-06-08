const reasons = [
  {
    t: "Genuine Australian partnership",
    d: "Local accountability, local accents, local hours. You always know who is responsible for your project.",
  },
  {
    t: "AI with a clear use case",
    d: "We deploy AI where it earns its keep — automation, support, content and learning — not as a buzzword.",
  },
  {
    t: "Enterprise-grade engineering",
    d: "Architectures designed for security, scale and uptime, whether you have 100 users or 100,000.",
  },
  {
    t: "Transparent commercials",
    d: "Fixed scopes, fixed timelines, fixed fees. You always know what you're paying for and why.",
  },
  {
    t: "Sector depth",
    d: "Real experience across healthcare, education, hospitality and the trades — not generic theory.",
  },
  {
    t: "A long-term partner",
    d: "We build platforms that will run for years, with the support model to match.",
  },
];

export function WhyUs() {
  return (
    <section className="relative overflow-hidden bg-sand py-28 md:py-36">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full opacity-40 blur-3xl"
        style={{ background: "color-mix(in oklab, var(--gold) 60%, transparent)" }}
      />
      <div className="container-x relative">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <div className="text-xs uppercase tracking-[0.22em] text-accent">
              Why Quantum Strategies
            </div>
            <h2 className="mt-4 text-balance text-4xl md:text-5xl">
              Six reasons clients{" "}
              <span className="italic text-accent">stay with us.</span>
            </h2>
            <p className="mt-6 text-muted-foreground">
              We are not the cheapest agency you'll speak with — we are
              consistently the one clients keep working with, year after year.
            </p>
          </div>
          <div className="md:col-span-8">
            <div className="grid gap-6 sm:grid-cols-2">
              {reasons.map((r, i) => (
                <div
                  key={r.t}
                  className="rounded-2xl glass p-6 transition-transform hover:-translate-y-1"
                >
                  <div className="flex items-center gap-3">
                    <span className="grid h-8 w-8 place-items-center rounded-full bg-ink text-xs text-background">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="font-display text-lg text-ink">{r.t}</div>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {r.d}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
