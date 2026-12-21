import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { oneTrade } = await loadKata(kataDir);

test("examples_1", () => {
  assert.equal(oneTrade([7, 1, 5, 3, 6, 4]), 5);
});

test("examples_2", () => {
  assert.equal(oneTrade([7, 6, 4, 3, 1]), 0);
});

test("examples_3", () => {
  assert.equal(oneTrade([]), 0);
});

test("no_later_day_1", () => {
  assert.equal(oneTrade([1]), 0);
});

test("no_later_day_2", () => {
  assert.equal(oneTrade([2, 1]), 0);
});

test("no_later_day_3", () => {
  assert.equal(oneTrade([1, 4, 2]), 3);
});
