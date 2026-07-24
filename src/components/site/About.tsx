import { SectionHeader } from "@/components/site/SectionHeader";

export function About() {
  return (
    <section className="section-pad relative">
      <div className="container-x">
        <div className="grid gap-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-5">
            <SectionHeader
              id="about"
              size="md"
              title="About"
              headline={
                <>
                  A consultancy built around{" "}
                  <span className="italic text-accent">smarter care</span> and
                  measurable outcomes.
                </>
              }
            />
          </div>
          <div className="md:col-span-7">
            <p className="text-lg leading-relaxed text-foreground/85">
              Quantum Strategies is an Australian digital consultancy founded on
              a simple belief — technology should make organisations easier to
              run, not harder. We partner with healthcare providers,
              educational institutions and growing businesses to design AI,
              learning and software solutions that genuinely move the needle.
            </p>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              Led by consultant Dr Vinod Elete, our team in Australia and India
              bring senior strategic thinking together with disciplined
              engineering. The result is work that looks considered, behaves
              reliably and stands up to the realities of day-to-day operations.
            </p>

            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {[
                {
                  t: "Senior-led delivery",
                  d: "Every engagement is shaped by experienced practitioners, not handed off to juniors.",
                },
                {
                  t: "Outcome-first thinking",
                  d: "We measure success in adoption, efficiency and revenue — not deliverables shipped.",
                },
                {
                  t: "Built to scale",
                  d: "Enterprise-grade architecture from day one, so the platform grows with the business.",
                },
                {
                  t: "Local & global teams",
                  d: "Australian strategy, paired with a deep engineering bench across two time zones.",
                },
              ].map((b) => (
                <div key={b.t} className="rounded-2xl hairline bg-background p-5">
                  <div className="font-display text-lg text-ink">{b.t}</div>
                  <p className="mt-1.5 text-sm text-muted-foreground">{b.d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
