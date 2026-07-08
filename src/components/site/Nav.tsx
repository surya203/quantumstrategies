import { useEffect, useState } from "react";

const links = [
  { href: "#services", label: "Services" },
  { href: "#about", label: "About" },
  { href: "#industries", label: "Business sectors" },
  { href: "#process", label: "Process" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "py-4" : "py-6"
      }`}
    >
      <div className="container-x">
        <div
          className={`grid min-h-[5.5rem] grid-cols-[auto_1fr_auto] items-center gap-5 rounded-full py-2 pl-4 pr-5 transition-all duration-500 md:min-h-[6rem] md:gap-8 md:py-2.5 md:pl-5 md:pr-6 ${
            scrolled ? "glass shadow-[0_8px_30px_-12px_rgba(15,23,42,0.18)]" : ""
          }`}
        >
          <a href="#top" className="flex shrink-0 items-center self-center">
            <span className="inline-flex items-center overflow-hidden rounded-full ring-1 ring-ink/10">
              <img
                src="/logo.png"
                alt="Quantum Strategies — Smarter Care. Stronger Outcomes."
                className="h-11 w-auto object-contain object-center sm:h-12 md:h-[3.75rem]"
              />
            </span>
          </a>
          <nav className="hidden items-center justify-center gap-7 lg:gap-8 md:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-[15px] font-medium leading-none text-foreground/75 transition-colors hover:text-foreground md:text-base"
              >
                {l.label}
              </a>
            ))}
          </nav>
          <a
            href="#contact"
            className="inline-flex items-center justify-self-end gap-2 rounded-full bg-ink px-5 py-2.5 text-[15px] font-medium leading-none text-background transition-transform hover:-translate-y-0.5 md:px-6 md:py-3 md:text-base"
          >
            Enquire
            <span aria-hidden>→</span>
          </a>
        </div>
      </div>
    </header>
  );
}
