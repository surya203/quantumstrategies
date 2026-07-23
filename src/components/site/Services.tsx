const services = [
  {
    tag: "01",
    title: "AI School of Australia",
    body: "A next-generation, age-appropriate AI education programme that introduces students to artificial intelligence through practical projects, gamified learning and future-focused curriculum.",
    points: ["Age-based pathways", "Hands-on AI projects", "Industry-aligned skills"],
  },
  {
    tag: "02",
    title: "Customised Websites",
    body: "Professional, scalable websites built around your brand, your customers and your commercial goals — designed to perform, convert and grow with the business.",
    points: ["Brand-led design", "Enterprise-grade build", "SEO & performance"],
  },
  {
    tag: "03",
    title: "Digital Media Marketing & AI Videos",
    body: "AI-generated brand films, explainer animations and marketing media that help Australian businesses communicate clearly and consistently across every channel.",
    points: ["Brand storytelling", "Promotional campaigns", "Educational content"],
  },
  {
    tag: "04",
    title: "Customised Applications",
    body: "Tailor-made web and mobile applications for healthcare, hospitality and the trades — engineered to solve the operational problems off-the-shelf software cannot.",
    points: ["Healthcare & medical", "Restaurant & retail", "Trades & services"],
  },
  {
    tag: "05",
    title: "Customised Chatbots",
    body: "Intelligent, brand-aware AI assistants that handle enquiries around the clock, qualify leads and reduce the load on your support team without losing the human touch.",
    points: ["24/7 support", "Multilingual replies", "Website & app integration"],
  },
  {
    tag: "06",
    title: "LMS / AI-LMS Platforms",
    body: "Modern learning management systems for institutions, tutors and training organisations — with smart content tools, analytics and secure, scalable delivery.",
    points: ["Course authoring", "Progress analytics", "Online assessments"],
  },
];

export function Services() {
  return (
    <section id="services" className="py-28 md:py-36">
      <div className="container-x">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="text-xs uppercase tracking-[0.22em] text-accent">
              What we do
            </div>
            <h2 className="mt-4 text-balance text-4xl md:text-5xl">
              A complete digital capability,{" "}
              <span className="italic text-accent">delivered as one team.</span>
            </h2>
          </div>
          <p className="max-w-md text-muted-foreground">
            Six connected practices, one delivery standard. We design, build and
            support the systems Australian businesses rely on every day.
          </p>
        </div>

        <div className="mt-14 grid gap-px overflow-hidden rounded-3xl hairline bg-border md:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <article
              key={s.title}
              className="group relative flex flex-col gap-4 bg-background p-8 transition-colors hover:bg-secondary"
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-sm text-muted-foreground">
                  {s.tag}
                </span>
                <span className="h-px w-12 bg-border transition-all group-hover:w-20 group-hover:bg-accent" />
              </div>
              <h3 className="font-display text-2xl text-ink">{s.title}</h3>
              <p className="text-[15px] leading-relaxed text-muted-foreground">
                {s.body}
              </p>
              <ul className="mt-2 space-y-1.5">
                {s.points.map((p) => (
                  <li
                    key={p}
                    className="flex items-center gap-2 text-sm text-foreground/80"
                  >
                    <span className="h-1 w-1 rounded-full bg-gold" />
                    {p}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
