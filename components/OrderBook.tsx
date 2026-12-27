"use client";

import { useState } from "react";

type Side = "buy" | "sell";
type Order = { id: number; qty: number };
type Level = { price: number; orders: Order[] };
type Book = { asks: Level[]; bids: Level[]; note: string };

const level = (price: number, ids: number[], sizes: number[]): Level => ({
  price,
  orders: sizes.map((qty, i) => ({ id: ids[i], qty })),
});

// Best price first on both sides. Within a level, the oldest order is first in line.
const opening: Book = {
  asks: [level(10003, [4, 9], [20, 30]), level(10004, [2, 7, 11], [40, 10, 30]), level(10005, [1, 6], [50, 60])],
  bids: [level(10001, [5, 8], [30, 20]), level(10000, [3, 10], [60, 20]), level(9999, [12, 13, 14], [40, 40, 30])],
  note: "Send an order. It fills at the best price first, then oldest first.",
};

const money = (price: number) => (price / 100).toFixed(2);

/** Match against the other side at any price, and report what filled. */
function trade(book: Book, side: Side, qty: number): Book {
  let left = qty;
  const fills: string[] = [];
  const rest: Level[] = [];
  for (const { price, orders } of side === "buy" ? book.asks : book.bids) {
    let filled = 0;
    const waiting: Order[] = [];
    for (const order of orders) {
      const take = Math.min(left, order.qty);
      left -= take;
      filled += take;
      if (order.qty > take) waiting.push({ ...order, qty: order.qty - take });
    }
    if (filled) fills.push(`${filled} at ${money(price)}`);
    if (waiting.length) rest.push({ price, orders: waiting });
  }
  const verb = side === "buy" ? "Bought" : "Sold";
  const note = fills.length ? `${verb} ${fills.join(", ")}.${left ? ` ${left} left unfilled.` : ""}` : "Nothing left to match on that side.";
  return { ...book, [side === "buy" ? "asks" : "bids"]: rest, note };
}

function Row({ price, orders, ask }: Level & { ask: boolean }) {
  return (
    <li className="grid grid-cols-[4.5rem_1fr_2.5rem] items-center gap-3 py-1">
      <span className="tabular-nums">{money(price)}</span>
      <span className="flex h-6 gap-[3px]">
        {orders.map((order) => (
          <span
            key={order.id}
            style={{ width: `${(order.qty / 130) * 100}%` }}
            className={`transition-[width] duration-200 ${ask ? "border border-ink" : "bg-ink"}`}
          />
        ))}
      </span>
      <span className="text-right tabular-nums text-soft">{orders.reduce((sum, order) => sum + order.qty, 0)}</span>
    </li>
  );
}

/** A small working model of price-time priority. */
export function OrderBook() {
  const [book, setBook] = useState(opening);
  const button = "h-11 border border-ink px-5 font-text text-[15px] font-medium transition-colors";

  return (
    <div className="font-code text-[13px]">
      <ul aria-label="Sell orders" className="min-h-24">
        {[...book.asks].reverse().map((row) => (
          <Row key={row.price} {...row} ask />
        ))}
      </ul>
      <div aria-hidden className="my-2 border-t border-rule" />
      <ul aria-label="Buy orders" className="min-h-24">
        {book.bids.map((row) => (
          <Row key={row.price} {...row} ask={false} />
        ))}
      </ul>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button type="button" onClick={() => setBook((b) => trade(b, "buy", 40))} className={`${button} hover:bg-ink hover:text-paper`}>
          Buy 40
        </button>
        <button type="button" onClick={() => setBook((b) => trade(b, "sell", 40))} className={`${button} bg-ink text-paper hover:bg-pencil`}>
          Sell 40
        </button>
        <button type="button" onClick={() => setBook(opening)} className="h-11 px-2 font-text text-[15px] text-soft underline-offset-4 hover:text-ink hover:underline">
          Reset
        </button>
      </div>
      <p aria-live="polite" className="mt-4 min-h-11 font-text text-[15px] leading-snug text-soft">
        {book.note}
      </p>
    </div>
  );
}
