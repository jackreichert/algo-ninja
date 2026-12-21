import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { rangeSums } = await loadKata(kataDir);

test("example", () => {
  assert.deepEqual(rangeSums([1, 3, 5], [["sum", 0, 2], ["set", 1, 2], ["sum", 0, 2]]), [9, 8]);
});

test("set_replaces_and_leaves_values", () => {
  const values = [1, 3, 5];
  assert.deepEqual(rangeSums(values, [["set", 0, 0], ["sum", 0, 2]]), [8]);
  assert.deepEqual(values, [1, 3, 5]);
});

test("set_replaces_and_leaves_values_1", () => {
  assert.deepEqual(rangeSums([4], [["sum", 0, 0]]), [4]);
});

test("set_replaces_and_leaves_values_2", () => {
  assert.deepEqual(rangeSums([1, 3, 5], [["sum", 1, 1]]), [3]);
});

test("set_replaces_and_leaves_values_3", () => {
  assert.deepEqual(rangeSums([9007199254740992, 1], [["sum", 0, 1]]), [9007199254740993n]);
});
