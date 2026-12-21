import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { twinMedian } = await loadKata(kataDir);

test("examples", () => {
  assert.equal(twinMedian([1, 3], [2]), 2);
  assert.equal(twinMedian([1, 2], [3, 4]), 2.5);
  assert.equal(twinMedian([], [1]), 1);
});

test("duplicates_average", () => {
  const left = [1, 2];
  const right = [1, 2];
  assert.equal(twinMedian(left, right), 1.5);
  assert.deepEqual(left, [1, 2]);
  assert.deepEqual(right, [1, 2]);
  assert.equal(twinMedian([], [1, 2]), 1.5);
  assert.equal(twinMedian([1], [-2, -1, 3]), 0);
  assert.equal(twinMedian([-2, -1], []), -1.5);
});
