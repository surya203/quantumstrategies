import { useState, type FormEvent } from "react";
import { SectionHeader } from "@/components/site/SectionHeader";

const helpOptions = ["AI School", "Website", "Application", "Chatbot", "LMS", "AI Video"];

export function Contact() {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [topic, setTopic] = useState<string | null>(null);
  const [brief, setBrief] = useState("");
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Quantum Strategies enquiry${topic ? ` — ${topic}` : ""}`,
    );
    const body = encodeURIComponent(
      [
        `Name: ${name}`,
        `Company: ${company}`,
        `Email: ${email}`,
        `Phone: ${phone}`,
        `Topic: ${topic ?? "Not specified"}`,
        "",
        "Brief:",
        brief,
      ].join("\n"),
    );
    window.location.href = `mailto:vinodelete@quantumstrategies.com.au?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <section className="section-pad relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(60% 50% at 20% 50%, color-mix(in oklab, var(--accent) 16%, transparent), transparent 70%), radial-gradient(40% 40% at 90% 80%, color-mix(in oklab, var(--gold) 30%, transparent), transparent 70%)",
        }}
      />
      <div className="container-x">
        <div
          id="contact"
          className="scroll-mt-site grid gap-12 rounded-[2rem] bg-ink p-6 text-background sm:p-8 md:grid-cols-12 md:p-14"
        >
          <div className="md:col-span-5">
            <SectionHeader
              size="md"
              tone="dark"
              title="Contact"
              headline={
                <>
                  Tell us what you're trying to{" "}
                  <span className="italic text-gold">build.</span>
                </>
              }
            />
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
                  <div className="font-display text-xl text-background">Dr Vinod Elete</div>
                  <div className="text-background/50">Sydney – Hyderabad</div>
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
                <a
                  href="mailto:velete@hotmail.com"
                  className="block break-all font-display text-lg text-background sm:text-xl"
                >
                  velete@hotmail.com
                </a>
                <a
                  href="mailto:vinodelete@quantumstrategies.com.au"
                  className="mt-1 block break-all font-display text-lg text-background sm:text-xl"
                >
                  vinodelete@quantumstrategies.com.au
                </a>
              </div>
            </div>
          </div>
          <form
            onSubmit={onSubmit}
            className="md:col-span-7 rounded-2xl glass-dark p-5 sm:p-6 md:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Field
                label="Full name"
                placeholder="Jane Wilson"
                value={name}
                onChange={setName}
                required
              />
              <Field
                label="Company"
                placeholder="Wilson & Co."
                value={company}
                onChange={setCompany}
              />
              <Field
                label="Email"
                type="email"
                placeholder="jane@company.com.au"
                value={email}
                onChange={setEmail}
                required
              />
              <Field
                label="Phone"
                placeholder="+61 4xx xxx xxx"
                value={phone}
                onChange={setPhone}
              />
            </div>
            <div className="mt-5">
              <label className="mb-2 block text-xs uppercase tracking-[0.18em] text-background/60">
                What can we help with?
              </label>
              <div className="flex flex-wrap gap-2">
                {helpOptions.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setTopic(topic === c ? null : c)}
                    className={`rounded-full border px-3 py-1 text-xs transition-colors ${
                      topic === c
                        ? "border-gold bg-gold/20 text-gold"
                        : "border-white/20 text-background/80 hover:border-white/40"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-5">
              <label className="mb-2 block text-xs uppercase tracking-[0.18em] text-background/60">
                A short brief
              </label>
              <textarea
                rows={5}
                value={brief}
                onChange={(e) => setBrief(e.target.value)}
                placeholder="Tell us about your business and what you're hoping to achieve."
                className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-base text-background placeholder:text-background/40 outline-none transition-colors focus:border-gold sm:text-sm"
                required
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
              {sent
                ? "Opening your email app — send the message to complete your enquiry."
                : "We typically respond within one business day, Monday to Friday."}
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
  value,
  onChange,
  required,
}: {
  label: string;
  type?: string;
  placeholder?: string;
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
}) {
  return (
    <div>
      <label className="mb-2 block text-xs uppercase tracking-[0.18em] text-background/60">
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-base text-background placeholder:text-background/40 outline-none transition-colors focus:border-gold sm:text-sm"
      />
    </div>
  );
}
