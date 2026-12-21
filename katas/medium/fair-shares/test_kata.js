import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { fairShares } = await loadKata(kataDir);

test("examples_1", () => {
  assert.equal(fairShares([1, 0, 2]), 5);
});

test("examples_2", () => {
  assert.equal(fairShares([1, 2, 2]), 4);
});

test("examples_3", () => {
  assert.equal(fairShares([3, 2, 1]), 6);
});

test("examples_4", () => {
  assert.equal(fairShares([]), 0);
});

test("edges", () => {
  const ratings = [1, 2, 2];
  assert.equal(fairShares(ratings), 4);
  assert.deepEqual(ratings, [1, 2, 2]);
});

test("edges_1", () => {
  assert.equal(fairShares([5]), 1);
});

test("edges_2", () => {
  assert.equal(fairShares([1, 3, 2]), 4);
});
