/**
 * The matching rules of lib/me_order_book.cpp in TypeScript: best price first,
 * then oldest first, and a trade prints at the resting order's price.
 * Every function is pure, so the page and the server start from the same book.
 */

export type Side = "buy" | "sell";

export interface Order {
  id: number;
  side: Side;
  /** In cents, so no price is ever a fraction. */
  price: number;
  qty: number;
  mine: boolean;
}

export interface Trade {
  id: number;
  /** Side of the order that arrived and took the price. */
  side: Side;
  price: number;
  qty: number;
  /** Set when one side of the trade was the visitor. */
  mine?: Side;
}

export interface Market {
  /** Best price first, oldest first within a price. */
  bids: Order[];
  asks: Order[];
  /** Newest first. */
  trades: Trade[];
  /** The visitor's trades, newest first. */
  fills: Trade[];
  /** The visitor's balances: cents and units. */
  cash: number;
  units: number;
  last: number;
  nextId: number;
  seed: number;
}

export const maxQty = 500;
/** Price levels shown on each side of the book. */
export const depth = 8;
const open = 10000;
const keep = 24;
/** Simulated quotes kept on each side. */
const maxQuotes = 28;

const before = (a: Order, b: Order) => (a.side === "buy" ? a.price >= b.price : a.price <= b.price);

/** Match an order, then rest whatever is left. A market order has no price and never rests. */
export function submit(market: Market, side: Side, price: number | null, qty: number, mine = false): Market {
  const id = market.nextId;
  let nextId = id + 1;
  let left = qty;
  let { cash, units, last } = market;
  const resting = [...(side === "buy" ? market.asks : market.bids)];
  const printed: Trade[] = [];

  while (left > 0 && resting.length) {
    const top = resting[0];
    if (price !== null && (side === "buy" ? price < top.price : price > top.price)) break;
    // Nobody trades with themselves: the older order is cancelled.
    if (mine && top.mine) {
      resting.shift();
      continue;
    }
    const size = Math.min(left, top.qty);
    left -= size;
    last = top.price;
    const owner: Side | undefined = mine ? side : top.mine ? top.side : undefined;
    printed.unshift({ id: nextId++, side, price: top.price, qty: size, mine: owner });
    if (owner) {
      const sign = owner === "buy" ? 1 : -1;
      units += sign * size;
      cash -= sign * size * top.price;
    }
    if (size === top.qty) resting.shift();
    else resting[0] = { ...top, qty: top.qty - size };
  }

  const own = [...(side === "buy" ? market.bids : market.asks)];
  if (left > 0 && price !== null) {
    const order: Order = { id, side, price, qty: left, mine };
    const at = own.findIndex((other) => !before(other, order));
    own.splice(at < 0 ? own.length : at, 0, order);
  }

  return {
    ...market,
    bids: side === "buy" ? own : resting,
    asks: side === "buy" ? resting : own,
    trades: [...printed, ...market.trades].slice(0, keep),
    fills: [...printed.filter((trade) => trade.mine), ...market.fills],
    cash,
    units,
    last,
    nextId,
  };
}

export const cancel = (market: Market, id: number): Market => ({
  ...market,
  bids: market.bids.filter((order) => order.id !== id),
  asks: market.asks.filter((order) => order.id !== id),
});

/** mulberry32: small, seeded, and the same on the server and in the browser. */
function random(seed: number): [number, number] {
  const next = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(next ^ (next >>> 15), 1 | next);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return [((t ^ (t >>> 14)) >>> 0) / 4294967296, next];
}

/** One move by the simulated traders: quote, take, or pull a quote. */
export function step(market: Market): Market {
  let seed = market.seed;
  const roll = () => {
    const [value, next] = random(seed);
    seed = next;
    return value;
  };

  const action = roll();
  // Lean back towards the opening price so the market never wanders off.
  const side: Side = roll() < 0.5 + (open - market.last) / 400 ? "buy" : "sell";
  const size = 1 + Math.floor(roll() ** 2 * 40);
  const offset = 1 + Math.floor(roll() * (depth + 1));
  const thin = levels(side === "buy" ? market.bids : market.asks).length < depth;
  let next = market;

  if (action < 0.24 && !thin) {
    next = submit(market, side, null, size);
  } else if (action < 0.36 && !thin) {
    const quotes = (side === "buy" ? market.bids : market.asks).filter((order) => !order.mine);
    if (quotes.length) next = cancel(market, quotes[Math.floor(roll() * quotes.length)].id);
  } else {
    // Quote around the far side's best price, so quotes rest instead of trading.
    const far = side === "buy" ? market.asks[0]?.price ?? market.last + 1 : market.bids[0]?.price ?? market.last - 1;
    next = submit(market, side, side === "buy" ? far - offset : far + offset, size);
  }

  return trim({ ...next, seed });
}

/** Pull simulated quotes that are too deep to be seen or too old. The visitor's orders always stay. */
function trim(market: Market): Market {
  const near = (orders: Order[]) => {
    const limit = levels(orders)[depth + 3]?.price;
    const quotes = orders.filter((order) => !order.mine);
    const oldest = quotes.map((order) => order.id).sort((a, b) => b - a)[maxQuotes - 1] ?? 0;
    return orders.filter(
      (order) =>
        order.mine ||
        (order.id >= oldest && (limit === undefined || (order.side === "buy" ? order.price >= limit : order.price <= limit)))
    );
  };
  return { ...market, bids: near(market.bids), asks: near(market.asks) };
}

export interface Level {
  price: number;
  qty: number;
  mine: boolean;
}

/** Orders grouped by price, best first. */
export function levels(orders: Order[]): Level[] {
  const out: Level[] = [];
  for (const order of orders) {
    const level = out.at(-1);
    if (level?.price === order.price) {
      level.qty += order.qty;
      level.mine ||= order.mine;
    } else {
      out.push({ price: order.price, qty: order.qty, mine: order.mine });
    }
  }
  return out;
}

/** The opening book, after enough moves to look traded. */
export function openMarket(): Market {
  let market: Market = { bids: [], asks: [], trades: [], fills: [], cash: 0, units: 0, last: open, nextId: 1, seed: 2829 };
  for (let i = 0; i < 160; i++) market = step(market);
  return market;
}
