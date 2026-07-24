function CircleLogo({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={`pointer-events-none absolute z-0 hidden items-center justify-center overflow-hidden rounded-full bg-white p-0.5 shadow-[0_10px_36px_-14px_rgba(15,23,42,0.32)] ring-1 ring-ink/10 lg:flex xl:p-1 ${className ?? ""}`}
    >
      <img
        src="/logo.png"
        alt=""
        className="h-[125%] w-[125%] max-w-none select-none object-contain object-center"
      />
    </span>
  );
}

export function Hero() {
  return (
    <section id="top" className="section-pad-b scroll-mt-site relative overflow-x-clip pt-36 sm:pt-40 md:pt-44">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(70% 50% at 50% 0%, color-mix(in oklab, var(--accent) 18%, transparent) 0%, transparent 60%), radial-gradient(40% 30% at 80% 20%, color-mix(in oklab, var(--gold) 28%, transparent) 0%, transparent 70%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--ink) 1px, transparent 1px), linear-gradient(to bottom, var(--ink) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />
      <CircleLogo className="left-5 top-[36%] size-40 -translate-y-1/2 xl:left-10 xl:size-52 2xl:left-14 2xl:size-56" />
      <CircleLogo className="right-5 top-[36%] size-40 -translate-y-1/2 xl:right-10 xl:size-52 2xl:right-14 2xl:size-56" />
      <div className="container-x relative z-10">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full glass px-3.5 py-1.5 text-xs text-foreground/70">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" />
            Australian-built AI, automation & digital platforms
          </div>
          <h1 className="mt-7 text-balance font-display text-4xl leading-[1.08] sm:text-5xl md:text-6xl lg:text-7xl lg:leading-[1.02]">
            Smarter systems.{" "}
            <span className="italic text-accent">Stronger outcomes</span> for
            modern Australian businesses.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-balance text-base text-muted-foreground sm:mt-7 sm:text-lg">
            Quantum Strategies designs and delivers tailored AI, learning
            platforms, applications and digital experiences — engineered for
            healthcare, education and growing enterprises across Australia.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-background transition-all hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-18px_rgba(15,23,42,0.5)]"
            >
              Book a discovery call
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </a>
            <a
              href="#services"
              className="inline-flex items-center gap-2 rounded-full hairline bg-background/60 px-6 py-3.5 text-sm font-medium text-foreground transition-colors hover:bg-background"
            >
              Explore our services
            </a>
          </div>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-x-10 gap-y-3 text-xs uppercase tracking-[0.22em] text-muted-foreground">
            <span>AI School of Australia</span>
            <span className="hidden h-1 w-1 rounded-full bg-muted-foreground/50 md:inline-block" />
            <span>Healthcare Platforms</span>
            <span className="hidden h-1 w-1 rounded-full bg-muted-foreground/50 md:inline-block" />
            <span>LMS / AI-LMS</span>
            <span className="hidden h-1 w-1 rounded-full bg-muted-foreground/50 md:inline-block" />
            <span>AI Chatbots</span>
          </div>
        </div>

        <div className="relative mx-auto mt-14 max-w-6xl md:mt-16">
          <div className="grid gap-4 md:grid-cols-4">
            {[
              { k: "12+", v: "Years building digital products" },
              { k: "60+", v: "Platforms delivered across sectors" },
              { k: "99.9%", v: "Uptime on managed services" },
              { k: "2 nations", v: "Australia & India delivery teams" },
            ].map((s) => (
              <div
                key={s.v}
                className="rounded-2xl glass p-6 text-left transition-transform hover:-translate-y-1"
              >
                <div className="font-display text-4xl text-ink">{s.k}</div>
                <div className="mt-2 text-sm text-muted-foreground">{s.v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
