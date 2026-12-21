import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { feeStretch } = await loadKata(kataDir);

test("examples_1", () => {
  assert.equal(feeStretch([1, 3, 2, 8, 4, 9], 2), 8);
});

test("examples_2", () => {
  assert.equal(feeStretch([1, 3], 3), 0);
});

test("empty_prices", () => {
  const prices = [];
  assert.equal(feeStretch(prices, 1), 0);
  assert.deepEqual(prices, []);
});

test("empty_prices_1", () => {
  assert.equal(feeStretch([5], 0), 0);
});

test("three_sales", () => {
  const prices = [1, 5, 1, 5, 1, 5];
  assert.equal(feeStretch(prices, 1), 9);
  assert.deepEqual(prices, [1, 5, 1, 5, 1, 5]);
});
