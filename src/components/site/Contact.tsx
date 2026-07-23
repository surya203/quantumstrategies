export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden py-28 md:py-36">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(60% 50% at 20% 50%, color-mix(in oklab, var(--accent) 16%, transparent), transparent 70%), radial-gradient(40% 40% at 90% 80%, color-mix(in oklab, var(--gold) 30%, transparent), transparent 70%)",
        }}
      />
      <div className="container-x">
        <div className="grid gap-12 rounded-[2rem] bg-ink p-8 text-background md:grid-cols-12 md:p-14">
          <div className="md:col-span-5">
            <div className="text-xs uppercase tracking-[0.22em] text-gold">
              Let's talk
            </div>
            <h2 className="mt-4 text-balance text-4xl text-background md:text-5xl">
              Tell us what you're trying to{" "}
              <span className="italic text-gold">build.</span>
            </h2>
            <p className="mt-6 text-background/70">
              Share a few details and one of our consultants will be in touch
              within one business day to organise a discovery call. No sales
              pressure — just a useful conversation.
            </p>
            <div className="mt-10 space-y-5 text-sm">
              <div className="flex flex-wrap items-start gap-x-10 gap-y-3">
                <div>
                  <div className="text-background/50">Australia</div>
                  <a href="tel:+61421824010" className="font-display text-xl text-background">
                    +61 421 824 010
                  </a>
                </div>
                <div>
                  <div className="text-background/50">Contact</div>
                  <div className="font-display text-xl text-background">Dr. VINOD ELETE</div>
                  <div className="text-background/50">Sydney - Hyderabad</div>
                </div>
              </div>
              <div>
                <div className="text-background/50">India</div>
                <a href="tel:+919908375545" className="font-display text-xl text-background">
                  +91 99083 75545
                </a>
              </div>
              <div>
                <div className="text-background/50">Email</div>
                <a href="mailto:velete@hotmail.com" className="block font-display text-xl text-background">
                  velete@hotmail.com
                </a>
                <a
                  href="mailto:vinodelete@quantumstrategies.com.au"
                  className="mt-1 block font-display text-xl text-background"
                >
                  vinodelete@quantumstrategies.com.au
                </a>
              </div>
            </div>
          </div>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="md:col-span-7 rounded-2xl glass-dark p-6 md:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Full name" placeholder="Jane Wilson" />
              <Field label="Company" placeholder="Wilson & Co." />
              <Field label="Email" type="email" placeholder="jane@company.com.au" />
              <Field label="Phone" placeholder="+61 4xx xxx xxx" />
            </div>
            <div className="mt-5">
              <label className="mb-2 block text-xs uppercase tracking-[0.18em] text-background/60">
                What can we help with?
              </label>
              <div className="flex flex-wrap gap-2">
                {["AI School", "Website", "Application", "Chatbot", "LMS", "AI Video"].map((c) => (
                  <span
                    key={c}
                    className="rounded-full border border-white/20 px-3 py-1 text-xs text-background/80"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>
            <div className="mt-5">
              <label className="mb-2 block text-xs uppercase tracking-[0.18em] text-background/60">
                A short brief
              </label>
              <textarea
                rows={5}
                placeholder="Tell us about your business and what you're hoping to achieve."
                className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-background placeholder:text-background/40 outline-none transition-colors focus:border-gold"
              />
            </div>
            <button
              type="submit"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3.5 text-sm font-medium text-gold-foreground transition-transform hover:-translate-y-0.5"
            >
              Send enquiry
              <span aria-hidden>→</span>
            </button>
            <p className="mt-4 text-xs text-background/50">
              We typically respond within one business day, Monday to Friday.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  type = "text",
  placeholder,
}: {
  label: string;
  type?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="mb-2 block text-xs uppercase tracking-[0.18em] text-background/60">
        {label}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-background placeholder:text-background/40 outline-none transition-colors focus:border-gold"
      />
    </div>
  );
}
