import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { sumPicks } = await loadKata(kataDir);

test("examples", () => {
  assert.deepEqual(sumPicks([2, 3, 6, 7], 7), [[2, 2, 3], [7]]);
  assert.deepEqual(sumPicks([2], 1), []);
  const coins = [7, 2, 3, 6];
  assert.deepEqual(sumPicks(coins, 7), [[2, 2, 3], [7]]);
  assert.deepEqual(coins, [7, 2, 3, 6]);
  assert.deepEqual(sumPicks([2], 0), [[]]);
});

test("edges", () => {
  assert.deepEqual(sumPicks([2, 3, 5], 8), [[2, 2, 2, 2], [2, 3, 3], [3, 5]]);
  assert.deepEqual(sumPicks([], 0), [[]]);
});
