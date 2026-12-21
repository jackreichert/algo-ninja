import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { bandMedian } = await loadKata(kataDir);

test("examples", () => {
  assert.deepEqual(bandMedian([1, 3, -1, -3, 5, 3, 6, 7], 3), [1, -1, -1, 3, 5, 6]);
  assert.deepEqual(bandMedian([1], 1), [1]);
});

test("duplicate window", () => {
  assert.deepEqual(bandMedian([1, 2, 3, 4, 5], 3), [2, 3, 4]);
  assert.deepEqual(bandMedian([1, 1, 1, 2], 3), [1, 1]);
});
