const quotes = [
  {
    q: "Quantum took the time to understand how our clinic actually runs before suggesting a single piece of technology. The result is a platform our team genuinely uses.",
    a: "Practice Manager, Metropolitan Medical Group",
  },
  {
    q: "Vinod and the team delivered a learning platform that finally feels modern. Our tutors love it, and the analytics have changed how we plan programmes.",
    a: "Director, Independent Training Institute",
  },
  {
    q: "Honest advice, sensible commercials and a finished product that looks and behaves the way they promised at the start. A rare combination.",
    a: "Operations Lead, Multi-site Hospitality Group",
  },
];

export function Testimonials() {
  return (
    <section className="bg-secondary py-28 md:py-36">
      <div className="container-x">
        <div className="mx-auto max-w-3xl text-center">
          <div className="text-xs uppercase tracking-[0.22em] text-accent">
            What clients say
          </div>
          <h2 className="mt-4 text-balance text-4xl md:text-5xl">
            Quiet confidence,{" "}
            <span className="italic text-accent">spoken plainly.</span>
          </h2>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {quotes.map((q) => (
            <figure
              key={q.a}
              className="flex flex-col gap-6 rounded-3xl bg-background p-8 hairline"
            >
              <span className="font-display text-5xl leading-none text-gold">
                "
              </span>
              <blockquote className="text-[15px] leading-relaxed text-foreground/85">
                {q.q}
              </blockquote>
              <figcaption className="mt-auto border-t pt-4 text-xs uppercase tracking-[0.18em] text-muted-foreground">
                {q.a}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
