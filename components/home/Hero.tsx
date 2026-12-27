import React from "react";
import { Code2, FileText, Github, Linkedin, Mail, MapPin, Phone, Twitter } from "lucide-react";
import { site } from "@/lib/site";
import { TerminalPanel } from "./TerminalPanel";

const socials = [
  { icon: Github, href: site.socials.github, label: "GitHub" },
  { icon: Linkedin, href: site.socials.linkedin, label: "LinkedIn" },
  { icon: Code2, href: site.socials.leetcode, label: "LeetCode" },
  { icon: Twitter, href: site.socials.twitter, label: "X" },
];

/** Who, what and proof in one screen: the pitch beside a terminal that answers for it. */
export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-name"
      className="relative flex min-h-svh items-center px-5 pb-32 pt-16 sm:px-8 lg:px-12"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16">
        <div>
          <p className="flex items-center gap-2.5 text-[15px] text-muted">
            <span aria-hidden className="size-2 rounded-full bg-accent-green" />
            Open to AI infrastructure roles in Dubai or remote
          </p>

          <h1
            id="hero-name"
            className="mt-6 text-[clamp(4.25rem,10vw,8.5rem)] font-semibold leading-[0.88] tracking-[-0.065em]"
          >
            {site.name}
          </h1>

          <p className="mt-8 max-w-xl text-balance text-[clamp(1.5rem,2.4vw,2.125rem)] font-medium leading-[1.18] tracking-[-0.03em]">
            I build AI agents that can be trusted with real money.
          </p>
          <p className="mt-5 max-w-[54ch] text-pretty text-[17px] leading-relaxed text-muted">
            Lead AI Infrastructure &amp; Full-Stack Engineer at Allocations, a FINRA-regulated firm managing{" "}
            <span className="font-medium text-foreground">$5B in client assets</span>. I work on tool protocols,
            execution safety and the systems underneath.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              className="inline-flex h-12 items-center gap-2 rounded-lg bg-foreground px-6 text-[15px] font-medium text-background transition-opacity hover:opacity-90"
            >
              <Mail className="size-4" aria-hidden />
              Send me a message
            </a>
            <a
              href="#resume"
              className="inline-flex h-12 items-center gap-2 rounded-lg border border-card-border bg-card px-6 text-[15px] font-medium transition-colors hover:border-card-hover"
            >
              <FileText className="size-4" aria-hidden />
              View resume
            </a>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-muted">
            <span className="flex items-center gap-1.5">
              <MapPin className="size-4 shrink-0" aria-hidden />
              {site.locations.join(" and ")}
            </span>
            <a href={`tel:${site.phone}`} className="flex items-center gap-1.5 tabular-nums hover:text-foreground">
              <Phone className="size-4 shrink-0" aria-hidden />
              {site.phoneDisplay}
            </a>
            <span className="-ml-2 flex">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  title={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex size-11 items-center justify-center rounded-lg transition-colors hover:bg-foreground/5 hover:text-foreground"
                >
                  <Icon className="size-[18px]" aria-hidden />
                </a>
              ))}
            </span>
          </div>
        </div>

        <TerminalPanel className="min-w-0" />
      </div>
    </section>
  );
}
