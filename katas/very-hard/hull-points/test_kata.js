import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { hullPoints } = await loadKata(kataDir);

test("examples", () => {
  assert.deepEqual(hullPoints([[0, 0], [0, 2], [2, 0], [2, 2], [1, 1]]), [[0, 0], [2, 0], [2, 2], [0, 2]]);
  assert.deepEqual(hullPoints([[0, 0], [1, 1], [2, 2]]), [[0, 0], [2, 2]]);
});

test("starts_at_lowest_then_leftmost", () => {
  const points = [[0, 1], [1, 0], [2, 1], [1, 2]];
  assert.deepEqual(hullPoints(points), [[1, 0], [2, 1], [1, 2], [0, 1]]);
  assert.deepEqual(points, [[0, 1], [1, 0], [2, 1], [1, 2]]);
  assert.deepEqual(hullPoints([]), []);
  assert.deepEqual(hullPoints([[4, 5]]), [[4, 5]]);
  const shallow = [[0, 0], [134217724, 134217723], [134217725, 134217724]];
  assert.deepEqual(hullPoints(shallow), [[0, 0], [134217724, 134217723], [134217725, 134217724]]);
  assert.deepEqual(shallow, [[0, 0], [134217724, 134217723], [134217725, 134217724]]);
});
