"use client";

import { Fragment, useEffect, useReducer, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { button } from "@/components/ui/button";
import { cancel, depth, levels, maxQty, openMarket, step, submit, type Level, type Market, type Side } from "@/lib/exchange";
import { cn } from "@/lib/utils";

const money = new Intl.NumberFormat("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const cents = (value: number) => money.format(value / 100);
/** A signed amount with a real minus sign, so columns line up. */
const signed = (value: number, format: (n: number) => string = String) =>
  value === 0 ? format(0) : `${value > 0 ? "+" : "−"}${format(Math.abs(value))}`;

const motion = "(prefers-reduced-motion: reduce)";
const prefersStill = () => window.matchMedia(motion).matches;
const watchMotion = (changed: () => void) => {
  const query = window.matchMedia(motion);
  query.addEventListener("change", changed);
  return () => query.removeEventListener("change", changed);
};

type State = { market: Market; note: string };
type Action =
  | { type: "step" }
  | { type: "submit"; side: Side; price: number | null; qty: number }
  | { type: "cancel"; id: number };

function reduce({ market, note }: State, action: Action): State {
  if (action.type === "step") return { market: step(market), note };
  if (action.type === "cancel") return { market: cancel(market, action.id), note: "Order cancelled." };

  const { side, price, qty } = action;
  const next = submit(market, side, price, qty, true);
  const fills = next.fills.slice(0, next.fills.length - market.fills.length);
  const filled = fills.reduce((sum, fill) => sum + fill.qty, 0);
  const paid = fills.reduce((sum, fill) => sum + fill.qty * fill.price, 0);
  const left = qty - filled;
  const said = [
    filled && `${side === "buy" ? "Bought" : "Sold"} ${filled} at ${cents(paid / filled)}.`,
    left && (price === null ? `No one left to trade the other ${left}.` : `${left} waiting at ${cents(price)}.`),
  ];
  return { market: next, note: said.filter(Boolean).join(" ") };
}

/** One price level. The bar is the engine's own source, cut to the size on offer. */
function Row({ level, side, most, code, onPick }: { level?: Level; side: Side; most: number; code: string; onPick: (price: number) => void }) {
  if (!level) return <div className="h-7" />;
  return (
    <button
      type="button"
      tabIndex={-1}
      onClick={() => onPick(level.price)}
      className="group grid h-7 w-full cursor-pointer grid-cols-[4rem_minmax(0,1fr)_2.5rem] items-center gap-3 tabular-nums"
    >
      <span className={cn("text-left transition-colors group-hover:text-pencil", level.mine && "font-semibold")}>{cents(level.price)}</span>
      <span
        className={cn(
          "block h-5 min-w-1 overflow-hidden whitespace-pre text-left font-code text-[0.5625rem] leading-5 tracking-normal transition-[width] duration-300 ease-out",
          side === "buy" ? "bg-pencil text-[#8fa2ee]" : "bg-ink text-[#8f887b]"
        )}
        style={{ width: `${Math.max(2, (level.qty / most) * 100)}%` }}
      >
        {code}
      </span>
      <span className="text-right text-soft">{level.qty}</span>
    </button>
  );
}

function Choice<T extends string>({ name, label, value, options, onChange }: { name: string; label: string; value: T; options: [T, string][]; onChange: (value: T) => void }) {
  return (
    <fieldset className="grid grid-cols-2">
      <legend className="sr-only">{label}</legend>
      {options.map(([option, text], i) => (
        <label
          key={option}
          className={cn(
            "flex h-11 cursor-pointer items-center justify-center border border-ink/25 font-medium transition-colors hover:border-ink has-checked:border-ink has-checked:bg-ink has-checked:text-paper has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-pencil",
            i > 0 && "-ml-px"
          )}
        >
          <input type="radio" name={name} value={option} checked={value === option} onChange={() => onChange(option)} className="sr-only" />
          {text}
        </label>
      ))}
    </fieldset>
  );
}

const field = "h-11 w-full border border-ink/25 bg-transparent px-3 text-right tabular-nums transition-colors hover:border-ink disabled:text-soft disabled:hover:border-ink/25";

/** A working exchange: simulated traders, a real order book, and a ledger for the visitor's trades. */
export function Exchange({ code }: { code: string[] }) {
  const [{ market, note }, dispatch] = useReducer(reduce, null, () => ({ market: openMarket(), note: "" }));
  const [side, setSide] = useState<Side>("buy");
  const [kind, setKind] = useState<"market" | "limit">("market");
  const [qty, setQty] = useState("10");
  const [price, setPrice] = useState("");
  const [problem, setProblem] = useState("");
  const [choice, setRunning] = useState<boolean | null>(null);
  const still = useSyncExternalStore(watchMotion, prefersStill, () => false);
  const running = choice ?? !still;
  const root = useRef<HTMLDivElement>(null);

  // The market only trades while someone can see it.
  useEffect(() => {
    if (!running || !root.current) return;
    let timer: ReturnType<typeof setInterval> | undefined;
    let visible = false;
    const sync = () => {
      clearInterval(timer);
      if (visible && !document.hidden) timer = setInterval(() => dispatch({ type: "step" }), 380);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(root.current);
    document.addEventListener("visibilitychange", sync);
    return () => {
      clearInterval(timer);
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, [running]);

  const bids = levels(market.bids).slice(0, depth);
  const asks = levels(market.asks).slice(0, depth);
  const most = Math.max(60, ...bids.map((level) => level.qty), ...asks.map((level) => level.qty));
  const waiting = [...market.asks, ...market.bids].filter((order) => order.mine);
  const worth = market.cash + market.units * market.last;

  const pick = (value: number) => {
    setKind("limit");
    setPrice((value / 100).toFixed(2));
    setProblem("");
  };

  const send = (event: FormEvent) => {
    event.preventDefault();
    const size = Number(qty);
    const limit = Math.round(Number(price) * 100);
    if (!Number.isInteger(size) || size < 1 || size > maxQty) return setProblem(`Enter a whole quantity from 1 to ${maxQty}.`);
    if (kind === "limit" && !(limit >= 1 && limit <= 100000)) return setProblem("Enter a price from 0.01 to 1,000.00.");
    setProblem("");
    dispatch({ type: "submit", side, price: kind === "limit" ? limit : null, qty: size });
  };

  return (
    <div ref={root} className="pt-8">
      <div className="grid gap-x-12 gap-y-10 md:grid-cols-[minmax(0,1fr)_19rem]">
        <div>
          <p className="sr-only">Order book. Any price shown can also be typed into the order form.</p>
          <div aria-hidden>
            {Array.from({ length: depth }, (_, i) => depth - 1 - i).map((i) => (
              <Row key={i} level={asks[i]} side="sell" most={most} code={code[i]} onPick={pick} />
            ))}
            <div className="my-2 flex items-baseline gap-3 border-y border-rule py-2">
              <span className="text-[1.75rem] font-semibold leading-none tracking-[-0.035em] tabular-nums">{cents(market.last)}</span>
              <span className="text-soft">last price</span>
            </div>
            {Array.from({ length: depth }, (_, i) => (
              <Row key={i} level={bids[i]} side="buy" most={most} code={code[depth + i]} onPick={pick} />
            ))}
          </div>
        </div>

        <form onSubmit={send} noValidate aria-label="Place an order" className="flex flex-col gap-3">
          <Choice name="side" label="Side" value={side} onChange={setSide} options={[["buy", "Buy"], ["sell", "Sell"]]} />
          <Choice
            name="kind"
            label="Order type"
            value={kind}
            onChange={(next) => (next === "limit" ? pick(market.last) : setKind(next))}
            options={[["market", "Best price"], ["limit", "My price"]]}
          />
          <label className="grid grid-cols-[6rem_minmax(0,1fr)] items-center">
            Quantity
            <input value={qty} onChange={(event) => setQty(event.target.value)} inputMode="numeric" autoComplete="off" aria-describedby="order-note" className={field} />
          </label>
          <label className="grid grid-cols-[6rem_minmax(0,1fr)] items-center">
            Price
            <input
              value={kind === "limit" ? price : "Best available"}
              onChange={(event) => setPrice(event.target.value)}
              disabled={kind === "market"}
              inputMode="decimal"
              autoComplete="off"
              aria-describedby="order-note"
              className={field}
            />
          </label>
          <button type="submit" className={button("solid", "h-12")}>{side === "buy" ? "Buy" : "Sell"}</button>
          <p id="order-note" role="status" className={cn("min-h-12 text-pretty", problem ? "text-alert" : "text-soft")}>
            {problem || note || "Click any price in the book to trade at it."}
          </p>

          {waiting.length > 0 && (
            <ul aria-label="Your waiting orders" className="max-h-40 overflow-y-auto border-t border-rule">
              {waiting.map((order) => (
                <li key={order.id} className="flex items-center justify-between border-b border-rule py-2 tabular-nums">
                  {order.side === "buy" ? "Buy" : "Sell"} {order.qty} at {cents(order.price)}
                  <button type="button" onClick={() => dispatch({ type: "cancel", id: order.id })} className="link cursor-pointer">
                    Cancel<span className="sr-only"> order to {order.side} {order.qty} at {cents(order.price)}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}

          <button type="button" onClick={() => setRunning(!running)} className="link mt-auto w-fit cursor-pointer text-soft">
            {running ? "Pause the market" : "Run the market"}
          </button>
        </form>
      </div>

      <table className="mt-12 w-full table-fixed border-t border-ink text-right tabular-nums">
        <caption className="pb-3 text-left font-medium">Your ledger</caption>
        <thead className="text-soft">
          <tr className="border-b border-rule [&>th]:py-2 [&>th]:font-normal">
            <th scope="col" className="w-[36%] text-left">Trade</th>
            <th scope="col" className="text-left">Account</th>
            <th scope="col">Units</th>
            <th scope="col" className="w-[28%]">Cash</th>
          </tr>
        </thead>
        <tbody>
          {market.fills.length === 0 && (
            <tr>
              <td colSpan={4} className="h-28 text-center text-soft">Every trade you make is booked here twice, once for each side.</td>
            </tr>
          )}
          {market.fills.slice(0, 4).map((fill) => {
            const units = fill.mine === "buy" ? fill.qty : -fill.qty;
            const cash = -units * fill.price;
            return (
              <Fragment key={fill.id}>
                <tr className="posting">
                  <th scope="rowgroup" rowSpan={2} className="border-b border-rule py-3 text-left align-top font-medium">
                    {units > 0 ? "Bought" : "Sold"} {fill.qty} at {cents(fill.price)}
                  </th>
                  <td className="pt-3 text-left">You</td>
                  <td className="pt-3">{signed(units)}</td>
                  <td className="pt-3">{signed(cash, cents)}</td>
                </tr>
                <tr className="posting border-b border-rule text-soft">
                  <td className="pb-3 text-left">Market</td>
                  <td className="pb-3">{signed(-units)}</td>
                  <td className="pb-3">{signed(-cash, cents)}</td>
                </tr>
              </Fragment>
            );
          })}
        </tbody>
        {market.fills.length > 0 && (
          <tfoot>
            <tr className="[&>*]:pt-3">
              <th scope="row" className="text-left font-medium">You hold</th>
              <td className="text-left text-soft">{market.fills.length} {market.fills.length === 1 ? "trade" : "trades"}</td>
              <td>{signed(market.units)}</td>
              <td>{signed(market.cash, cents)}</td>
            </tr>
            <tr>
              <th scope="row" colSpan={3} className="text-left font-medium">{worth < 0 ? "Loss" : "Profit"} at the last price</th>
              <td className={cn("font-medium", worth > 0 && "text-pencil", worth < 0 && "text-alert")}>{signed(worth, cents)}</td>
            </tr>
          </tfoot>
        )}
      </table>
    </div>
  );
}
