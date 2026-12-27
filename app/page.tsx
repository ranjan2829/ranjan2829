import { readFile } from "node:fs/promises";
import { join } from "node:path";
import type { ReactNode } from "react";
import { CodePortrait } from "@/components/CodePortrait";
import { ContactForm } from "@/components/ContactForm";
import { button } from "@/components/ui/button";
import { education, roles } from "@/lib/resume";
import { site } from "@/lib/site";
import { skillGroups } from "@/lib/skills";

const repo = "https://github.com/ranjan2829";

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
const columns = "grid gap-x-8 gap-y-1 grid-cols-[minmax(0,1fr)_auto] lg:grid-cols-[15rem_minmax(0,1fr)_13rem]";

/** One ledger section: its label in the margin, its entries across the page. */
function Section({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="rule relative grid scroll-mt-4 gap-x-8 pb-16 lg:grid-cols-[10rem_minmax(0,1fr)] lg:pb-24">
      <h2 id={`${id}-title`} className="pb-3 pt-5 font-medium">{label}</h2>
      <div>{children}</div>
    </section>
  );
}

export default async function Home() {
  // From the exchange engine repository; printed inside the name.
  const source = await readFile(join(process.cwd(), "lib/me_order_book.cpp"), "utf8");

  return (
    <main id="main" className="mx-auto max-w-[120rem] px-5 sm:px-8 lg:px-12">
      <header className="grid gap-x-8 gap-y-8 pb-16 pt-8 lg:grid-cols-[27rem_minmax(0,1fr)] lg:pb-20 lg:pt-12">
        <h1 className="sr-only">{site.name}, AI and fintech engineer</h1>
        <CodePortrait word={site.name} source={source} className="w-52 lg:w-60" />
        <div>
          <p className="max-w-[38rem] text-pretty text-[1.375rem] leading-[1.4] tracking-[-0.02em]">
            AI and fintech engineer. I lead AI infrastructure at{" "}
            <a href="https://www.allocations.com" {...out} className="link">Allocations</a>, a FINRA-regulated firm managing $5B
            in client assets. Before that I built trading agents that held their own wallets at{" "}
            <a href="https://gigabrain.gg" {...out} className="link">GigaBrain</a>.
          </p>
          <p className="mt-4 text-soft">Dubai and Pune. Open to AI infrastructure roles in Dubai or remote.</p>
          <nav aria-label="Primary" className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
            <span className="flex gap-3">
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
        <ul className="-mx-4">
          {work.map((item, i) => (
            <li key={item.name} className={`row px-4 py-5 ${i ? "border-t border-rule" : ""} ${columns}`}>
              <h3 className="font-medium">
                <a href={item.href} {...out} className="after:absolute after:inset-0">
                  {item.name} <span aria-hidden className="arrow">↗</span>
                </a>
              </h3>
              <p className="quiet order-3 col-span-2 max-w-[68ch] text-pretty lg:order-none lg:col-span-1">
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
              <span className="order-3 col-span-2 lg:order-none lg:col-span-1">{role.title}</span>
              <span className="flex justify-end gap-3 whitespace-nowrap tabular-nums text-soft">
                {role.date}
                <span aria-hidden className="plus w-3 text-center text-ink">+</span>
              </span>
            </summary>
            <ul className="max-w-[68ch] space-y-2 pb-8 lg:ml-[17rem]">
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
            <span className="order-3 col-span-2 lg:order-none lg:col-span-1">{item.title}, {item.detail}</span>
            <span className="text-right tabular-nums text-soft">{item.date}</span>
          </div>
        ))}
      </Section>

      <Section id="tools" label="Tools">
        <dl>
          {skillGroups.map((group, i) => (
            <div key={group.category} className={`grid gap-x-8 gap-y-1 py-4 lg:grid-cols-[15rem_minmax(0,1fr)] ${i ? "border-t border-rule" : "lg:pt-5"}`}>
              <dt className="font-medium">{group.category}</dt>
              <dd className="text-pretty text-soft">{group.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="contact" label="Contact">
        <div className="grid gap-x-8 gap-y-8 pt-5 lg:grid-cols-[15rem_minmax(0,1fr)]">
          <div>
            <p className="max-w-[28ch] text-pretty">Goes straight to my inbox. Or write from your own mail:</p>
            <ul className="mt-4 space-y-3">
              <li><a href={`https://mail.google.com/mail/?view=cm&to=${site.email}`} {...out} className="link">Open in Gmail</a></li>
              <li><a href={`mailto:${site.email}`} className="link">Open mail app</a></li>
            </ul>
          </div>
          <ContactForm />
        </div>
      </Section>
    </main>
  );
}
