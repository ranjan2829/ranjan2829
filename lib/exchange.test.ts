import assert from "node:assert/strict";
import { test } from "node:test";
import { cancel, depth, levels, openMarket, step, submit, type Market } from "./exchange.ts";

const empty: Market = { bids: [], asks: [], trades: [], fills: [], cash: 0, units: 0, last: 10000, nextId: 1, seed: 1 };

test("best price first, then oldest first, at the resting price", () => {
  let m = submit(empty, "sell", 10002, 5);
  m = submit(m, "sell", 10001, 5);
  m = submit(m, "sell", 10001, 5);
  const [first, second] = m.asks;
  m = submit(m, "buy", 10002, 7, true);
  assert.deepEqual(m.fills.map((f) => [f.price, f.qty]), [[10001, 2], [10001, 5]]);
  assert.ok(first.id < second.id);
  assert.equal(m.asks[0].id, second.id);
  assert.equal(m.asks[0].qty, 3);
  assert.equal(m.cash, -70007);
  assert.equal(m.units, 7);
});

test("a limit order rests its remainder, a market order does not", () => {
  const m = submit(empty, "sell", 10000, 3);
  assert.equal(submit(m, "buy", 10000, 5).bids[0].qty, 2);
  assert.equal(submit(m, "buy", null, 5).bids.length, 0);
  assert.equal(submit(m, "buy", 9999, 5).trades.length, 0);
});

test("the visitor is filled when someone takes their resting order", () => {
  const m = submit(submit(empty, "sell", 10000, 4, true), "buy", null, 4);
  assert.equal(m.fills[0].mine, "sell");
  assert.equal(m.cash, 40000);
  assert.equal(m.units, -4);
});

test("nobody trades with themselves", () => {
  const m = submit(submit(empty, "sell", 10000, 4, true), "buy", 10000, 4, true);
  assert.equal(m.fills.length, 0);
  assert.equal(m.asks.length, 0);
  assert.equal(m.bids[0].qty, 4);
});

test("cancel removes one order", () => {
  const m = submit(empty, "buy", 9999, 1, true);
  assert.equal(cancel(m, m.bids[0].id).bids.length, 0);
});

test("a long session never crosses, empties or drifts, and the ledger balances", () => {
  let m = openMarket();
  let low = Infinity, high = 0;
  for (let i = 0; i < 20000; i++) {
    m = step(m);
    if (i % 50 === 0) m = submit(m, i % 100 ? "buy" : "sell", i % 150 ? null : m.last, 1 + (i % 30), true);
    assert.ok(m.bids.length && m.asks.length, "empty at " + i);
    assert.ok(m.bids[0].price < m.asks[0].price, "crossed at " + i);
    assert.ok([...m.bids, ...m.asks].every((o) => o.qty > 0));
    low = Math.min(low, m.last);
    high = Math.max(high, m.last);
  }
  assert.ok(levels(m.bids).length >= depth - 3 && levels(m.asks).length >= depth - 3);
  assert.ok(low > 9500 && high < 10500, `${low} ${high}`);
  const cash = m.fills.reduce((sum, f) => sum + (f.mine === "buy" ? -1 : 1) * f.qty * f.price, 0);
  const units = m.fills.reduce((sum, f) => sum + (f.mine === "buy" ? 1 : -1) * f.qty, 0);
  assert.equal(cash, m.cash);
  assert.equal(units, m.units);
  console.log({ low, high, bids: levels(m.bids).slice(0, 3), asks: levels(m.asks).slice(0, 3) });
});
