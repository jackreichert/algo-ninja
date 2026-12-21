import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { minArrows } = await loadKata(kataDir);

test("examples_1", () => {
  assert.equal(minArrows([[10, 16], [2, 8], [1, 6], [7, 12]]), 2);
});

test("examples_2", () => {
  assert.equal(minArrows([[1, 2], [3, 4]]), 2);
});

test("examples_3", () => {
  assert.equal(minArrows([]), 0);
});

test("shared_endpoint_is_one_arrow", () => {
  const balloons = [[1, 2], [2, 3]];
  assert.equal(minArrows(balloons), 1);
  assert.deepEqual(balloons, [[1, 2], [2, 3]]);
});

test("a_wide_balloon_does_not_cover_a_gap", () => {
  const balloons = [[1, 10], [2, 3], [4, 5]];
  assert.equal(minArrows(balloons), 2);
  assert.deepEqual(balloons, [[1, 10], [2, 3], [4, 5]]);
  const famous = [[10, 16], [2, 8], [1, 6], [7, 12]];
  assert.equal(minArrows(famous), 2);
  assert.deepEqual(famous, [[10, 16], [2, 8], [1, 6], [7, 12]]);
});
