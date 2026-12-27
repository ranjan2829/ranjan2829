import Image from "next/image";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import type { ReactNode } from "react";
import { CodePortrait } from "@/components/CodePortrait";
import { ContactForm } from "@/components/ContactForm";
import { button } from "@/components/ui/button";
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

const work = [
  {
    name: "Allocations",
    date: "2026 to now",
    href: "https://www.allocations.com",
    what: "The AI layer for a FINRA-regulated firm: an assistant over live fund, investor and banking data, the tools it can use, and the rules that keep it from quoting a stale balance. Also AllocationsX, the firm's trading platform for pre-IPO shares.",
  },
  {
    name: "GigaBrain",
    date: "2025 to 2026",
    href: "https://gigabrain.gg",
    what: "Agents that place live trades on Hyperliquid, Lighter and Polymarket from their own smart-contract wallets. I built the trading tools, the wallets, the checks on every order, and x402 payments in USDC between agents.",
  },
  {
    name: "Exchange engine",
    date: "C++20",
    href: `${repo}/High-Frequency-Trading-Exchange-Engine`,
    what: "A matching engine with an order gateway, lock-free queues and multicast market data. A teaching and research project, not a production exchange.",
  },
  {
    name: "Hyperliquid RAG Agent",
    date: "Python",
    href: `${repo}/HyperLiquid-Agent`,
    what: "Semantic search and sentiment across Hyperliquid market chatter.",
  },
  {
    name: "AI Calling Agent",
    date: "Python",
    href: `${repo}/AI-Calling-Agent`,
    what: "Phones candidates and interviews them. Over 320 interviews, up to 70 calls at once.",
  },
  {
    name: "Perception AI",
    date: "TypeScript",
    href: "https://ai-illustration-sigma.vercel.app/",
    code: `${repo}/Perception-AI-App`,
    what: "Draw an equation by hand and get the answer back, typeset.",
  },
];

const out = { target: "_blank", rel: "noopener noreferrer" };
const columns = "grid gap-x-8 gap-y-1 grid-cols-[minmax(0,1fr)_auto] md:grid-cols-[13rem_minmax(0,1fr)_12rem]";

/** One ledger section: its label centred above its entries. */
function Section({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-10 pb-20 lg:pb-28">
      <h2 id={`${id}-title`} className="pb-6 text-center text-2xl font-medium tracking-[-0.025em]">{label}</h2>
      <div className="rule relative">{children}</div>
    </section>
  );
}

export default async function Home() {
  // From the exchange engine repository; printed inside the name.
  const source = await readFile(join(process.cwd(), "lib/me_order_book.cpp"), "utf8");

  return (
    <main id="main" className="mx-auto max-w-[62rem] px-5 sm:px-8">
      <header className="flex flex-col items-center gap-8 pb-24 pt-16 text-center lg:pb-32 lg:pt-24">
        <h1 className="sr-only">{site.name}, AI and fintech engineer</h1>
        <CodePortrait word={site.name} source={source} className="w-56 lg:w-72" />
        <div>
          <p className="mx-auto max-w-[38rem] text-balance text-[1.375rem] leading-[1.4] tracking-[-0.02em]">
            AI and fintech engineer. I lead AI infrastructure at{" "}
            <a href="https://www.allocations.com" {...out} className="link">Allocations</a>, a FINRA-regulated firm managing $5B
            in client assets. Before that I built trading agents that held their own wallets at{" "}
            <a href="https://gigabrain.gg" {...out} className="link">GigaBrain</a>.
          </p>
          <p className="mt-4 text-soft">Dubai and Pune. Open to AI infrastructure roles in Dubai or remote.</p>
          <nav aria-label="Primary" className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-5">
            <span className="flex w-full justify-center gap-3">
              <a href="#contact" className={button("solid")}>Message me</a>
              <a href={site.resume} {...out} className={button("outline")}>Resume</a>
            </span>
            <a href={site.socials.github} {...out} className="link">GitHub</a>
            <a href={site.socials.linkedin} {...out} className="link">LinkedIn</a>
            <a href={site.socials.leetcode} {...out} className="link">LeetCode</a>
            <a href={site.socials.twitter} {...out} className="link">X</a>
          </nav>
        </div>
      </header>

      <Section id="work" label="Work">
        <ul className="grid gap-x-8 gap-y-12 pb-12 pt-8 md:grid-cols-2">
          {products.map((item) => (
            <li key={item.name} className="product relative">
              <div className="overflow-hidden border border-rule">
                <Image src={item.image} alt={item.alt} sizes="(min-width: 62rem) 29rem, (min-width: 48rem) 50vw, 100vw" className="shot w-full" />
              </div>
              <h3 className="mt-4 font-medium">
                <a href={item.href} {...out} className="after:absolute after:inset-0">
                  {item.name} <span aria-hidden className="arrow">↗</span>
                </a>
              </h3>
              <p className="mt-1 text-pretty text-soft">{item.what}</p>
            </li>
          ))}
        </ul>
        <ul className="border-t border-rule">
          {work.map((item, i) => (
            <li key={item.name} className={`row py-5 ${i ? "border-t border-rule" : ""} ${columns}`}>
              <h3 className="font-medium">
                <a href={item.href} {...out} className="after:absolute after:inset-0">
                  {item.name} <span aria-hidden className="arrow">↗</span>
                </a>
              </h3>
              <p className="quiet order-3 col-span-2 max-w-[68ch] text-pretty md:order-none md:col-span-1">
                {item.what}
                {item.code && (
                  <>
                    {" "}
                    <a href={item.code} {...out} className="link relative z-10">Read its source</a>
                  </>
                )}
              </p>
              <span className="quiet text-right tabular-nums">{item.date}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="experience" label="Experience">
        {roles.map((role, i) => (
          <details key={`${role.company}${role.date}`} className={i ? "border-t border-rule" : ""}>
            <summary className={`py-5 transition-colors hover:text-pencil ${columns}`}>
              <span className="font-medium">{role.company}</span>
              <span className="order-3 col-span-2 md:order-none md:col-span-1">{role.title}</span>
              <span className="flex justify-end gap-3 whitespace-nowrap tabular-nums text-soft">
                {role.date}
                <span aria-hidden className="plus w-3 text-center text-ink">+</span>
              </span>
            </summary>
            <ul className="max-w-[68ch] space-y-2 pb-8 md:ml-[15rem]">
              {role.highlights.map((point) => (
                <li key={point} className="text-pretty text-soft">{point}</li>
              ))}
            </ul>
          </details>
        ))}
      </Section>

      <Section id="education" label="Education">
        {education.map((item, i) => (
          <div key={item.title} className={`py-5 ${i ? "border-t border-rule" : ""} ${columns}`}>
            <span className="font-medium">{item.company}</span>
            <span className="order-3 col-span-2 md:order-none md:col-span-1">{item.title}, {item.detail}</span>
            <span className="text-right tabular-nums text-soft">{item.date}</span>
          </div>
        ))}
      </Section>

      <Section id="tools" label="Tools">
        <dl>
          {skillGroups.map((group, i) => (
            <div key={group.category} className={`grid gap-x-8 gap-y-1 py-4 md:grid-cols-[13rem_minmax(0,1fr)] ${i ? "border-t border-rule" : "pt-5"}`}>
              <dt className="font-medium">{group.category}</dt>
              <dd className="text-pretty text-soft">{group.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="contact" label="Contact">
        <ContactForm />
        <p className="mt-6 text-center"><a href={`mailto:${site.email}`} className="link">{site.email}</a></p>
      </Section>
    </main>
  );
}
