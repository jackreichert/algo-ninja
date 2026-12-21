import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { straightHand } = await loadKata(kataDir);

test("examples_1", () => {
  assert.equal(straightHand([1, 2, 3, 6, 2, 3, 4, 7, 8], 3), true);
});

test("examples_2", () => {
  assert.equal(straightHand([1, 2, 3, 4, 5], 4), false);
});

test("examples_3", () => {
  assert.equal(straightHand([1], 1), true);
});

test("examples_4", () => {
  assert.equal(straightHand([1, 1, 2, 2, 3, 3], 2), false);
});

test("edges", () => {
  const hand = [1, 2, 3, 4, 5];
  assert.equal(straightHand(hand, 4), false);
  assert.deepEqual(hand, [1, 2, 3, 4, 5]);
});

test("edges_1", () => {
  assert.equal(straightHand([], 1), true);
});

test("edges_2", () => {
  assert.equal(straightHand([1, 1, 2, 2, 3, 3], 3), true);
});

test("edges_3", () => {
  assert.equal(straightHand([1, 2, 3, 4], 2), true);
});
