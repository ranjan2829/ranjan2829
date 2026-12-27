import { readFile } from "node:fs/promises";
import { join } from "node:path";
import Image from "next/image";
import type { ReactNode } from "react";
import { CodePortrait } from "@/components/CodePortrait";
import { ContactForm } from "@/components/ContactForm";
import { OrderBook } from "@/components/OrderBook";
import gigabrain from "@/public/projects/gigabrain.png";
import { education, roles } from "@/lib/resume";
import { site } from "@/lib/site";
import { skillGroups } from "@/lib/skills";

const allocations = [
  ["Assistant", "Streaming chat over live fund, investor and banking data. It must fetch fresh numbers before it answers, so it cannot quote a stale balance from earlier in the conversation."],
  ["Tools", "Three Model Context Protocol servers with more than 40 tools, behind an OAuth 2.0 provider I wrote with email codes and two-factor sign-in."],
  ["Trading", "AllocationsX, the firm's regulated platform for pre-IPO shares. A NestJS and Supabase API with a Next.js admin console, across 24 modules."],
  ["Documents", "Six kinds of legal agreement generated from deal data, sent for signature, each with a SHA-256 audit trail."],
];

const more = [
  { name: "AI Calling Agent", what: "Phones candidates and interviews them. Over 320 interviews, up to 70 calls at once.", href: "https://github.com/ranjan2829/AI-Calling-Agent", label: "Code" },
  { name: "Hyperliquid RAG Agent", what: "Semantic search and sentiment across Hyperliquid market chatter.", href: "https://hyper-liquid-agent.vercel.app/", label: "Demo" },
  { name: "Perception AI", what: "Draw an equation by hand and get the answer back, typeset.", href: "https://ai-illustration-sigma.vercel.app/", label: "Demo" },
];

const out = { target: "_blank", rel: "noopener noreferrer" };

function Work({ title, meta, children, aside }: { title: string; meta: string; children: ReactNode; aside: ReactNode }) {
  return (
    <article className="grid gap-x-16 gap-y-10 border-t border-ink pt-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <div>
        <h3 className="text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.08] tracking-[-0.03em]">{title}</h3>
        <p className="mt-2 text-soft">{meta}</p>
        <div className="mt-6 max-w-[46ch] space-y-4 text-pretty">{children}</div>
      </div>
      <div className="lg:pt-2">{aside}</div>
    </article>
  );
}

export default async function Home() {
  // From the exchange engine repository; printed inside the name.
  const source = await readFile(join(process.cwd(), "lib/me_order_book.cpp"), "utf8");
  const heading = "text-[clamp(2.25rem,5vw,4rem)] font-semibold leading-none tracking-[-0.04em]";

  return (
    <div className="mx-auto max-w-[82rem] px-5 sm:px-10">
      <header className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 py-6">
        <a href="#main" className="font-semibold">
          {site.name}
        </a>
        <nav aria-label="Primary" className="-mx-2 flex text-[15px] sm:text-base">
          <a href="#work" className="px-2 py-2 hover:text-pencil sm:px-3">Work</a>
          <a href="#experience" className="px-2 py-2 hover:text-pencil sm:px-3">Experience</a>
          <a href="#contact" className="px-2 py-2 hover:text-pencil sm:px-3">Contact</a>
          <a href={site.resume} {...out} className="px-2 py-2 hover:text-pencil sm:px-3">Resume</a>
        </nav>
      </header>

      <main id="main">
        <section aria-labelledby="name" className="pb-24 pt-6 sm:pt-10 lg:pb-36">
          <h1 id="name" className="sr-only">
            {site.name}, Lead AI Infrastructure and Full-Stack Engineer
          </h1>
          <CodePortrait word={site.name} source={source} />
          <p className="mt-6 text-[15px] text-soft">
            Filled with the code of{" "}
            <a href="https://github.com/ranjan2829/High-Frequency-Trading-Exchange-Engine/blob/main/ExchangeMatchingEngine/EXCHANGE/matcher/me_order_book.cpp" {...out} className="link">a matching engine I wrote</a>.
          </p>

          <div className="mt-14 grid gap-x-16 gap-y-8 lg:mt-20 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
            <p className="text-balance text-[clamp(1.875rem,4vw,3.25rem)] font-semibold leading-[1.08] tracking-[-0.035em]">
              I build AI agents that can be trusted with real money.
            </p>
            <div className="max-w-[46ch] lg:pt-2">
              <p className="text-pretty">
                I lead AI infrastructure at Allocations, a FINRA-regulated firm managing $5B in client assets. Before that I
                built trading agents that held their own wallets.
              </p>
              <p className="mt-4 text-pretty">
                I work from Dubai and Pune, and I am open to AI infrastructure roles in Dubai or remote.{" "}
                <a href="#contact" className="link">Write to me</a>.
              </p>
            </div>
          </div>
        </section>

        <section id="work" aria-labelledby="work-title" className="scroll-mt-8 space-y-20 pb-24 lg:space-y-28 lg:pb-36">
          <h2 id="work-title" className={heading}>Work</h2>

          <Work
            title="An AI layer for a regulated firm"
            meta="Allocations, 2026 to now"
            aside={
              <dl>
                {allocations.map(([name, text], i) => (
                  <div key={name} className={`grid gap-x-8 gap-y-1 py-5 sm:grid-cols-[8rem_1fr] ${i ? "border-t border-rule" : "lg:pt-0"}`}>
                    <dt className="font-semibold">{name}</dt>
                    <dd className="text-pretty text-soft">{text}</dd>
                  </div>
                ))}
              </dl>
            }
          >
            <p>
              An assistant that answers questions about funds, investors and banking. In finance, one that guesses is worse
              than none.
            </p>
            <p>
              So I built the assistant, the tools it is allowed to use, and the rules that keep it from making things up. Ten
              agents now sit behind one gateway.
            </p>
          </Work>

          <Work
            title="Agents that trade with their own wallets"
            meta="GigaBrain, 2025 to 2026"
            aside={
              <a href="https://gigabrain.gg" {...out} className="block border border-rule">
                <Image src={gigabrain} alt="The GigaBrain home page: Turn your strategies into personal autonomous trading agents" sizes="(min-width: 1024px) 46rem, 100vw" className="h-auto w-full" />
              </a>
            }
          >
            <p>
              Language models placing live trades on Hyperliquid, Lighter and Polymarket. I built the 30 tools they trade
              through, the smart-contract wallets they hold, and the checks every order has to pass.
            </p>
            <p>
              I also shipped x402 payments, so one agent can pay another in USDC for a single API call.
            </p>
            <p>
              <a href="https://gigabrain.gg" {...out} className="link">Visit GigaBrain</a>
            </p>
          </Work>

          <Work title="An exchange, in miniature" meta="Open source, C++20" aside={<OrderBook />}>
            <p>
              A matching engine with an order gateway, lock-free queues, multicast market data and sample trading clients.
              It is a teaching and research project, not a production exchange.
            </p>
            <p>The order book here is a small model of its central rule. Try it.</p>
            <p>
              <a href="https://github.com/ranjan2829/High-Frequency-Trading-Exchange-Engine" {...out} className="link">Read the code</a>
            </p>
          </Work>

          <div className="border-t border-ink pt-6">
            <h3 className="text-xl font-semibold tracking-tight">Also built</h3>
            <ul className="mt-4">
              {more.map((item) => (
                <li key={item.name} className="grid gap-x-8 gap-y-1 border-t border-rule py-5 sm:grid-cols-[14rem_1fr_auto]">
                  <span className="font-semibold">{item.name}</span>
                  <span className="text-pretty text-soft">{item.what}</span>
                  <a href={item.href} {...out} aria-label={`${item.name}: ${item.label}`} className="link w-fit">{item.label}</a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="experience" aria-labelledby="experience-title" className="scroll-mt-8 pb-24 lg:pb-36">
          <h2 id="experience-title" className={heading}>Experience</h2>
          <div className="mt-12 border-b border-rule">
            {roles.map((role) => (
              <details key={`${role.company}${role.date}`} className="group border-t border-rule">
                <summary className="grid grid-cols-[1fr_auto] gap-x-8 gap-y-0.5 py-5 transition-colors hover:text-pencil sm:grid-cols-[14rem_1fr_auto]">
                  <span className="order-3 col-span-2 text-soft sm:order-none sm:col-span-1">{role.date}</span>
                  <span>
                    <span className="font-semibold">{role.company}</span>
                    <span className="block text-pretty">{role.title}</span>
                  </span>
                  <span className="order-2 text-[15px] text-soft sm:order-none">
                    <span className="group-open:hidden">Details</span>
                    <span className="hidden group-open:inline">Close</span>
                  </span>
                </summary>
                <ul className="max-w-[72ch] space-y-3 pb-8 sm:ml-[16rem]">
                  {role.highlights.map((point) => (
                    <li key={point} className="text-pretty text-soft">{point}</li>
                  ))}
                </ul>
              </details>
            ))}
            {education.map((item) => (
              <div key={item.title} className="grid grid-cols-[1fr_auto] gap-x-8 gap-y-0.5 border-t border-rule py-5 sm:grid-cols-[14rem_1fr_auto]">
                <span className="order-3 col-span-2 text-soft sm:order-none sm:col-span-1">{item.date}</span>
                <span>
                  <span className="font-semibold">{item.company}</span>
                  <span className="block">{item.title}</span>
                </span>
                <span className="order-2 text-[15px] text-soft sm:order-none">{item.detail}</span>
              </div>
            ))}
          </div>

          <h3 className="mt-20 text-xl font-semibold tracking-tight">What I work with</h3>
          <dl className="mt-6 grid gap-x-16 gap-y-6 lg:grid-cols-2">
            {skillGroups.map((group) => (
              <div key={group.category}>
                <dt className="font-semibold">{group.category}</dt>
                <dd className="text-pretty text-soft">{group.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="contact" aria-labelledby="contact-title" className="grid scroll-mt-8 gap-x-16 gap-y-12 border-t border-ink pb-24 pt-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:pb-32">
          <div>
            <h2 id="contact-title" className={heading}>Write to me</h2>
            <p className="mt-6 max-w-[40ch] text-pretty">This goes straight to my inbox. If you prefer your own mail app, use the address below.</p>
            <ul className="mt-6 space-y-2">
              <li><a href={`mailto:${site.email}`} className="link break-all">{site.email}</a></li>
              <li><a href={`tel:${site.phone}`} className="link">{site.phoneDisplay}</a></li>
            </ul>
          </div>
          <ContactForm />
        </section>
      </main>

      <footer className="flex flex-wrap justify-between gap-x-8 gap-y-3 border-t border-rule py-8 text-[15px] text-soft">
        <span>{site.locations.join(" and ")}</span>
        <span className="flex flex-wrap gap-x-6 gap-y-2">
          <a href={site.socials.github} {...out} className="hover:text-pencil">GitHub</a>
          <a href={site.socials.linkedin} {...out} className="hover:text-pencil">LinkedIn</a>
          <a href={site.socials.leetcode} {...out} className="hover:text-pencil">LeetCode</a>
          <a href={site.socials.twitter} {...out} className="hover:text-pencil">X</a>
        </span>
      </footer>
    </div>
  );
}
