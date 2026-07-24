import { useState } from "react";
import { SectionHeader } from "@/components/site/SectionHeader";

const faqs = [
  {
    q: "Where is Quantum Strategies based?",
    a: "We are an Australian consultancy with a delivery team across Australia and India. Strategy, design and project leadership sit locally, with senior engineering capacity available across two time zones.",
  },
  {
    q: "What size of business do you typically work with?",
    a: "We work with established small and medium-sized organisations, growing enterprises, and institutions in healthcare and education. Engagements typically begin with a defined platform or programme rather than a one-off task.",
  },
  {
    q: "How are projects priced?",
    a: "Most engagements are scoped as a fixed-fee discovery followed by a fixed-fee build. You always have full visibility of the scope, the timeline and the commercials before any work starts.",
  },
  {
    q: "Do you offer ongoing support after launch?",
    a: "Yes. Every platform we deliver can be backed by a managed support agreement covering performance monitoring, maintenance and a clear product roadmap.",
  },
  {
    q: "Can you work with our existing systems?",
    a: "Absolutely. Most of our builds integrate with existing CRMs, POS systems, electronic medical records, payment gateways and identity providers. We design for the environment you already run.",
  },
  {
    q: "How do we start a conversation?",
    a: "The simplest way is a 30-minute discovery call. You can request one through the form below, or call our Australia or India numbers directly.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="section-pad">
      <div className="container-x">
        <div className="grid gap-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-4">
            <SectionHeader
              id="faq"
              size="md"
              title="FAQ"
              headline={
                <>
                  Sensible answers,{" "}
                  <span className="italic text-accent">without the jargon.</span>
                </>
              }
            />
          </div>
          <div className="md:col-span-8">
            <div className="divide-y hairline rounded-3xl bg-background">
              {faqs.map((f, i) => {
                const isOpen = open === i;
                return (
                  <button
                    key={f.q}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="block w-full px-4 py-5 text-left transition-colors hover:bg-secondary/60 sm:px-7 sm:py-6"
                  >
                    <div className="flex items-start justify-between gap-3 sm:items-center sm:gap-6">
                      <span className="font-display text-base text-ink sm:text-lg">
                        {f.q}
                      </span>
                      <span
                        className={`grid h-8 w-8 shrink-0 place-items-center rounded-full hairline transition-transform ${
                          isOpen ? "rotate-45 bg-ink text-background" : ""
                        }`}
                      >
                        +
                      </span>
                    </div>
                    <div
                      className={`grid overflow-hidden text-muted-foreground transition-all duration-500 ${
                        isOpen ? "mt-3 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="min-h-0">
                        <p className="text-[15px] leading-relaxed">{f.a}</p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
