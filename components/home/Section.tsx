import React from "react";
import { cn } from "@/lib/utils";

/** Standard page section: one gutter, one rhythm. */
export function Section({
  id,
  labelledBy,
  className,
  children,
}: {
  id: string;
  labelledBy: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn("relative isolate bg-background px-5 py-16 sm:px-8 lg:px-12 lg:py-24", className)}
    >
      <div className={"mx-auto w-full max-w-7xl"}>{children}</div>
    </section>
  );
}

/** Left-aligned section header, so the eye keeps one edge all the way down the page. */
export function SectionHeader({
  eyebrow,
  id,
  title,
  sub,
  aside,
}: {
  /** Context the title doesn't carry, such as the employer and dates. */
  eyebrow?: string;
  id: string;
  title: string;
  sub?: React.ReactNode;
  aside?: React.ReactNode;
}) {
  return (
    <header className="mb-10 max-w-3xl lg:mb-12">
      {eyebrow && <p className="mb-3 text-[15px] font-medium text-accent">{eyebrow}</p>}
      <h2
        id={id}
        className="text-balance text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.06] tracking-[-0.04em]"
      >
        {title}
      </h2>
      {sub && <p className="mt-4 max-w-[62ch] text-pretty text-[17px] leading-relaxed text-muted">{sub}</p>}
      {aside && <div className="mt-3 text-sm text-muted">{aside}</div>}
    </header>
  );
}

/** Small mono chip used for tech and skills. */
export function Chip({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-card-border bg-foreground/[0.03] px-2.5 py-1 font-mono text-[12px] text-muted",
        className
      )}
    >
      {children}
    </span>
  );
}
