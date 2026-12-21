import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { coinWays } = await loadKata(kataDir);

test("examples_1", () => {
  assert.equal(coinWays([1, 2, 5], 5), 4);
});

test("examples_2", () => {
  assert.equal(coinWays([2], 3), 0);
});

test("examples_3", () => {
  assert.equal(coinWays([2], 0), 1);
});

test("combinations_not_orders_1", () => {
  assert.equal(coinWays([1, 2], 3), 2);
});

test("combinations_not_orders_2", () => {
  assert.equal(coinWays([], 0), 1);
});
