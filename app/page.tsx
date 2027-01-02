import Image from "next/image";
import type { ReactNode } from "react";
import { AsciiSkyline } from "@/components/AsciiSkyline";
import { ContactForm } from "@/components/ContactForm";
import { button } from "@/components/ui/button";
import { Skyline } from "@/components/Skyline";
import { education, roles } from "@/lib/resume";
import { site } from "@/lib/site";
import { skillGroups } from "@/lib/skills";
import agentvault from "@/public/work/agentvault.webp";
import ledgerfund from "@/public/work/ledgerfund.webp";

const repo = "https://github.com/ranjan2829";

const products = [
  {
    name: "LedgerFund",
    href: "https://ledgerfundhq.com",
    image: ledgerfund,
    alt: "LedgerFund home page: Every currency. Always balanced.",
    what: "A double-entry ledger for funds and fintechs. One API for balances, holds and payouts, a signed close every day, and live sync from Stripe and crypto wallets.",
  },
  {
    name: "AgentVault",
    href: "https://useagentvault.com",
    image: agentvault,
    alt: "AgentVault home page: One brain for all your AI agents.",
    what: "Shared long-term memory for AI agents. Claude, GPT, Cursor and custom agents use one memory over MCP, REST or SDKs, and you can see who wrote what.",
  },
];

const projects = [
  {
    name: "Exchange engine",
    date: "C++20",
    tone: "bg-accent text-paper md:col-span-3",
    href: `${repo}/High-Frequency-Trading-Exchange-Engine`,
    what: "A matching engine with an order gateway, lock-free queues and multicast market data. A teaching and research project, not a production exchange.",
  },
  {
    name: "Hyperliquid RAG Agent",
    date: "Python",
    tone: "bg-ink text-paper md:col-span-2",
    href: `${repo}/HyperLiquid-Agent`,
    what: "Semantic search and sentiment across Hyperliquid market chatter.",
  },
  {
    name: "AI Calling Agent",
    date: "Python",
    tone: "bg-sand md:col-span-2",
    href: `${repo}/AI-Calling-Agent`,
    what: "Phones candidates and interviews them. Over 320 interviews, up to 70 calls at once.",
  },
  {
    name: "Perception AI",
    date: "TypeScript",
    tone: "bg-card md:col-span-3",
    href: "https://ai-illustration-sigma.vercel.app/",
    code: `${repo}/Perception-AI-App`,
    what: "Draw an equation by hand and get the answer back, typeset.",
  },
];

const out = { target: "_blank", rel: "noopener noreferrer" };
const columns = "grid gap-x-8 gap-y-1 grid-cols-[minmax(0,1fr)_auto] md:grid-cols-[16rem_minmax(0,1fr)_12rem]";

/** One chapter of the page: a large serif title above its content. */
function Section({ id, title, intro, dark, children }: { id: string; title: string; intro?: string; dark?: boolean; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`scroll-mt-13 ${dark ? "bg-ink text-paper" : "border-t border-rule"}`}>
      <div className="wrap py-20 lg:py-32">
        <div className="mb-12 flex flex-col justify-between gap-6 lg:mb-20 lg:flex-row lg:items-end">
          <h2 id={`${id}-title`} className="display text-[clamp(2.75rem,6vw,5.5rem)]">{title}</h2>
          {intro && <p className={`max-w-[30rem] text-pretty text-xl leading-snug ${dark ? "text-paper/70" : "text-soft"}`}>{intro}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <header className="sticky top-0 z-40 bg-paper/92 backdrop-blur-sm">
        <div className="wrap flex h-13 items-center justify-between text-sm">
          <a href="#main" className="font-medium">{site.name}</a>
          <nav aria-label="Primary" className="flex items-center gap-7">
            {["Products", "Experience", "Projects", "Tools"].map((name) => (
              <a key={name} href={`#${name.toLowerCase()}`} className="hidden py-2 transition-colors hover:text-accent sm:block">{name}</a>
            ))}
            <a href="#contact" className={button("solid", "h-9 px-4")}>Message me</a>
          </nav>
        </div>
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-rule" />
        <div aria-hidden className="progress absolute inset-x-0 bottom-0 h-px bg-accent" />
      </header>

      <main id="main">
        <div className="wrap pb-20 pt-4 lg:pb-28">
          <div className="overflow-hidden rounded-2xl bg-accent pt-6">
            <AsciiSkyline className="w-[94%] sm:w-[84%]" />
          </div>
          <h1 className="display mt-5 text-[clamp(6rem,16vw,14.5rem)] leading-[0.86]">
            {site.name}.<span className="sr-only"> AI and fintech engineer</span>
          </h1>
          <div className="mt-6 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <p className="max-w-[34rem] text-pretty text-xl leading-snug tracking-[-0.015em] sm:text-2xl sm:leading-snug">
                I build systems that move money and the AI agents that work on them.
              </p>
              <p className="mt-3 max-w-[36rem] text-pretty text-soft">
                AI and fintech engineer behind{" "}
                <a href="https://ledgerfundhq.com" {...out} className="link text-ink">LedgerFund</a> and{" "}
                <a href="https://useagentvault.com" {...out} className="link text-ink">AgentVault</a>. Dubai and Pune. Open to AI infrastructure roles in Dubai or remote.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-5">
              <span className="flex gap-3">
                <a href="#contact" className={button("solid")}>Message me</a>
                <a href={site.resume} {...out} className={button("outline")}>Resume</a>
              </span>
              <span className="flex gap-5">
                <a href={site.socials.github} {...out} className="link">GitHub</a>
                <a href={site.socials.linkedin} {...out} className="link">LinkedIn</a>
                <a href={site.socials.leetcode} {...out} className="link">LeetCode</a>
                <a href={site.socials.twitter} {...out} className="link">X</a>
              </span>
            </div>
          </div>
        </div>

        <Section id="products" title="Products">
          <ul className="grid gap-4">
            {products.map((item) => (
              <li key={item.name} className="card relative grid overflow-hidden rounded-2xl border border-rule bg-card lg:grid-cols-[1.7fr_1fr]">
                <div className="overflow-hidden">
                  <Image src={item.image} alt={item.alt} sizes="(min-width: 64rem) 55rem, 100vw" className="shot h-full w-full object-cover object-top" />
                </div>
                <div className="flex flex-col justify-end gap-4 p-6 sm:p-9">
                  <h3 className="display text-[clamp(2rem,3vw,2.75rem)]">{item.name}</h3>
                  <p className="text-pretty text-soft">{item.what}</p>
                  <a href={item.href} {...out} className="font-medium text-accent after:absolute after:inset-0">
                    Visit {item.name} <span aria-hidden className="arrow">↗</span>
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="experience" title="Experience" dark>
          {roles.map((role) => (
            <details key={`${role.company}${role.date}`} className="border-t border-paper/20 last:border-b">
              <summary className={`py-6 transition-colors hover:text-sand focus-visible:outline-sand ${columns}`}>
                <span className="display text-2xl leading-tight tracking-[-0.03em]">{role.company}</span>
                <span className="order-3 col-span-2 md:order-none md:col-span-1">
                  {role.title}
                  <span className="block text-pretty text-paper/65">{role.description}</span>
                </span>
                <span className="flex items-start justify-end gap-3 whitespace-nowrap tabular-nums text-paper/65">
                  {role.date}
                  <span aria-hidden className="plus w-3 text-center text-paper">+</span>
                </span>
              </summary>
              <ul className="max-w-[68ch] space-y-2 pb-9 md:ml-[18rem]">
                {role.highlights.map((point) => (
                  <li key={point} className="text-pretty text-paper/75">{point}</li>
                ))}
                {role.href && (
                  <li className="pt-2">
                    <a href={role.href} {...out} className="link text-sand hover:text-paper">Visit {role.site}</a>
                  </li>
                )}
              </ul>
            </details>
          ))}
        </Section>

        <Section id="projects" title="Side projects">
          <ul className="grid gap-3 md:grid-cols-5">
            {projects.map((item) => (
              <li key={item.name} className={`card relative flex min-h-72 flex-col justify-between gap-10 rounded-2xl p-6 sm:p-8 lg:min-h-80 ${item.tone}`}>
                <div className="flex items-start justify-between gap-6">
                  <h3 className="display text-[clamp(1.75rem,2.6vw,2.5rem)]">
                    <a href={item.href} {...out} className="after:absolute after:inset-0">{item.name}</a>
                  </h3>
                  <span aria-hidden className="arrow text-xl">↗</span>
                </div>
                <div>
                  <p className="max-w-[46ch] text-pretty text-lg leading-snug">
                    {item.what}
                    {item.code && (
                      <>
                        {" "}
                        <a href={item.code} {...out} className="link relative z-10">Read its source</a>
                      </>
                    )}
                  </p>
                  <p className="mt-4 text-sm">{item.date}</p>
                </div>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="tools" title="Tools">
          <dl className="grid gap-x-12 md:grid-cols-2">
            {skillGroups.map((group) => (
              <div key={group.category} className="border-t border-ink/80 pb-10 pt-4">
                <dt className="display text-2xl leading-tight tracking-[-0.03em]">{group.category}</dt>
                <dd className="mt-2 max-w-[60ch] text-pretty text-soft">{group.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="education" title="Education">
          {education.map((item) => (
            <div key={item.title} className={`border-t border-rule py-6 last:border-b ${columns}`}>
              <span className="display text-2xl leading-tight tracking-[-0.03em]">{item.company}</span>
              <span className="order-3 col-span-2 md:order-none md:col-span-1">{item.title}, {item.detail}</span>
              <span className="text-right tabular-nums text-soft">{item.date}</span>
            </div>
          ))}
        </Section>

        <Section id="contact" title="Contact">
          <ContactForm />
          <p className="mt-6"><a href={`mailto:${site.email}`} className="link">{site.email}</a></p>
        </Section>
      </main>

      <footer>
        <div className="wrap">
          <Skyline className="w-full max-w-[72rem]" />
        </div>
        <div className="bg-accent text-paper">
          <div className="wrap flex flex-col items-center pb-8 pt-10">
            <p aria-hidden className="display pb-[0.12em] text-[clamp(6rem,27vw,26rem)] leading-[0.95]">{site.name}</p>
            <p className="mt-6 text-sm">{site.locations.join(" and ")}</p>
          </div>
        </div>
      </footer>
    </>
  );
}
