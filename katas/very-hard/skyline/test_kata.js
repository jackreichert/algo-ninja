import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { skyline } = await loadKata(kataDir);

test("example", () => {
  assert.deepEqual(
    skyline([[2, 9, 10], [3, 7, 15], [5, 12, 12], [15, 20, 10], [19, 24, 8]]),
    [[2, 10], [3, 15], [7, 12], [12, 0], [15, 10], [20, 8], [24, 0]],
  );
});

test("flat_join_skips_a_point", () => {
  const buildings = [[0, 2, 3], [2, 5, 3]];
  assert.deepEqual(skyline(buildings), [[0, 3], [5, 0]]);
  assert.deepEqual(buildings, [[0, 2, 3], [2, 5, 3]]);
  const swapped = [[2, 5, 3], [0, 2, 3]];
  assert.deepEqual(skyline(swapped), [[0, 3], [5, 0]]);
  assert.deepEqual(swapped, [[2, 5, 3], [0, 2, 3]]);
});

test("flat_join_skips_a_point_1", () => {
  assert.deepEqual(skyline([]), []);
});
