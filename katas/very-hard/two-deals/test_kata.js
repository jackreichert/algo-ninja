import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { twoDeals } = await loadKata(kataDir);

test("examples_1", () => {
  assert.equal(twoDeals([3, 3, 5, 0, 0, 3, 1, 4]), 6);
});

test("examples_2", () => {
  assert.equal(twoDeals([1, 2, 3, 4, 5]), 4);
});

test("examples_3", () => {
  assert.equal(twoDeals([7, 6, 4, 3, 1]), 0);
});

test("empty_prices", () => {
  const prices = [];
  assert.equal(twoDeals(prices), 0);
  assert.deepEqual(prices, []);
});

test("empty_prices_1", () => {
  assert.equal(twoDeals([4]), 0);
});

test("best_single_trade_hides_two_deals", () => {
  const prices = [1, 2, 4, 2, 5, 7, 2, 4, 9, 0];
  assert.equal(twoDeals(prices), 13);
  assert.deepEqual(prices, [1, 2, 4, 2, 5, 7, 2, 4, 9, 0]);
});
