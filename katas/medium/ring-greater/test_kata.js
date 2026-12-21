import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { ringGreater } = await loadKata(kataDir);

test("examples", () => {
  assert.deepEqual(ringGreater([1, 2, 1]), [2, null, 2]);
  assert.deepEqual(ringGreater([5, 4, 3]), [null, 5, 5]);
  assert.deepEqual(ringGreater([1]), [null]);
  assert.deepEqual(ringGreater([]), []);
  assert.deepEqual(ringGreater([2, 2]), [null, null]);
  assert.deepEqual(ringGreater([1, 2, 3, 4, 3]), [2, 3, 4, null, 4]);
});

test("wraps negatives and leaves the list unchanged", () => {
  const values = [-1, -3, -2];
  assert.deepEqual(ringGreater(values), [null, -2, -1]);
  assert.deepEqual(values, [-1, -3, -2]);
  assert.deepEqual(ringGreater([3, 1, 2]), [null, 2, 3]);
});
