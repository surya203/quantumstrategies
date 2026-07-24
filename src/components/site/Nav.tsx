import { useEffect, useRef, useState } from "react";

const links = [
  { href: "#services", label: "Services" },
  { href: "#about", label: "About" },
  { href: "#industries", label: "Business sectors" },
  { href: "#process", label: "Process" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("");
  const tabRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = links.map((l) => l.href.slice(1));
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActive(`#${visible[0].target.id}`);
        }
      },
      {
        rootMargin: "-30% 0px -55% 0px",
        threshold: [0.05, 0.15, 0.3, 0.5],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!active) return;
    tabRefs.current[active]?.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
  }, [active]);

  const barSurface = scrolled
    ? "glass shadow-[0_8px_30px_-12px_rgba(15,23,42,0.18)]"
    : "bg-background/90 ring-1 ring-ink/10 backdrop-blur-sm";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "py-2 md:py-4" : "py-3 md:py-6"
      }`}
    >
      <div className="container-x flex flex-col gap-2 md:gap-0">
        {/* Bar 1 — logo + Enquire (laptop also holds centre links) */}
        <div
          className={`grid min-h-[3.75rem] grid-cols-[auto_1fr_auto] items-center gap-2 rounded-full py-1.5 pl-3 pr-3 transition-all duration-500 sm:min-h-[4.25rem] sm:gap-4 sm:pl-4 sm:pr-4 md:min-h-[6rem] md:gap-8 md:py-2.5 md:pl-5 md:pr-6 ${barSurface}`}
        >
          <a href="#top" className="flex shrink-0 items-center self-center">
            <span className="inline-flex items-center overflow-hidden rounded-full ring-1 ring-ink/10">
              <img
                src="/logo.png"
                alt="Quantum Strategies — Smarter Care. Stronger Outcomes."
                className="h-12 w-auto object-contain object-center sm:h-16 md:h-[3.75rem]"
              />
            </span>
          </a>

          <nav className="hidden items-center justify-center gap-7 lg:gap-8 md:flex">
            {links.map((l) => {
              const isActive = active === l.href;
              return (
                <a
                  key={l.href}
                  href={l.href}
                  className={`text-[15px] font-medium leading-none transition-colors md:text-base ${
                    isActive
                      ? "text-accent"
                      : "text-foreground/75 hover:text-foreground"
                  }`}
                >
                  {l.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center justify-self-end">
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 rounded-full bg-ink px-3.5 py-2 text-sm font-medium leading-none text-background transition-transform hover:-translate-y-0.5 sm:gap-2 sm:px-5 sm:py-2.5 sm:text-[15px] md:px-6 md:py-3 md:text-base"
            >
              Enquire
              <span aria-hidden>→</span>
            </a>
          </div>
        </div>

        {/* Bar 2 — mobile section tabs only (separate bar) */}
        <nav
          aria-label="Primary"
          className={`rounded-full px-2 py-2 transition-all duration-500 md:hidden ${barSurface}`}
        >
          <div className="flex gap-2 overflow-x-auto px-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {links.map((l) => {
              const isActive = active === l.href;
              return (
                <a
                  key={l.href}
                  href={l.href}
                  ref={(el) => {
                    tabRefs.current[l.href] = el;
                  }}
                  aria-current={isActive ? "true" : undefined}
                  className={`shrink-0 rounded-full px-3.5 py-2 text-[13px] font-medium leading-none transition-colors ${
                    isActive
                      ? "bg-accent text-accent-foreground"
                      : "bg-transparent text-foreground/75 ring-1 ring-ink/10 hover:text-foreground"
                  }`}
                >
                  {l.label}
                </a>
              );
            })}
          </div>
        </nav>
      </div>
    </header>
  );
}
