import type { ReactNode } from "react";

type SectionHeaderProps = {
  /** Anchor id for nav jumps — applied so every section lands the same */
  id?: string;
  /** Nav-matching landmark — the first thing visitors should read */
  title: string;
  /** Supporting line under the title */
  headline: ReactNode;
  description?: ReactNode;
  align?: "start" | "center";
  tone?: "light" | "dark";
  /** Full-width sections use lg; narrow columns use md */
  size?: "lg" | "md";
  className?: string;
};

export function SectionHeader({
  id,
  title,
  headline,
  description,
  align = "start",
  tone = "light",
  size = "lg",
  className = "",
}: SectionHeaderProps) {
  const isDark = tone === "dark";
  const isCenter = align === "center";
  const isMd = size === "md";

  return (
    <div
      id={id}
      className={[
        "flex flex-col",
        id ? "scroll-mt-site" : "",
        isCenter
          ? "mx-auto max-w-3xl items-center text-center"
          : "max-w-3xl items-start",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div
        className={`flex items-center gap-3 short-landscape:gap-2.5 ${
          isCenter ? "justify-center" : ""
        }`}
      >
        <span
          aria-hidden
          className={`h-1 w-1 shrink-0 rounded-full ${
            isDark ? "bg-gold" : "bg-accent"
          }`}
        />
        <span
          aria-hidden
          className={`h-px shrink-0 ${isMd ? "w-8 sm:w-10" : "w-10 sm:w-12"} ${
            isDark ? "bg-gold/70" : "bg-accent/70"
          }`}
        />
      </div>

      <h2
        className={`mt-4 text-balance font-display short-landscape:mt-2.5 tall-landscape:mt-3.5 ${
          isMd ? "section-title-md" : "section-title"
        } ${isDark ? "text-background" : "text-ink"}`}
      >
        {title}
      </h2>

      <p
        className={`mt-4 text-balance leading-snug short-landscape:mt-2.5 short-landscape:text-base tall-landscape:mt-3.5 ${
          isMd
            ? "text-base sm:text-lg md:text-xl"
            : "text-lg sm:text-xl md:text-2xl"
        } ${isDark ? "text-background/80" : "text-foreground/80"}`}
      >
        {headline}
      </p>

      {description ? (
        <p
          className={`mt-4 max-w-2xl text-[15px] leading-relaxed short-landscape:mt-2.5 short-landscape:text-sm md:mt-5 md:text-base ${
            isDark ? "text-background/65" : "text-muted-foreground"
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
