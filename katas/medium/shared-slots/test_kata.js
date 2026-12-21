import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { sharedSlots } = await loadKata(kataDir);

test("example", () => {
  assert.deepEqual(sharedSlots([[1, 3], [5, 9]], [[2, 6], [8, 10]]), [[2, 3], [5, 6], [8, 9]]);
});

test("shared_endpoint", () => {
  const left = [[1, 2]];
  const right = [[2, 3]];
  assert.deepEqual(sharedSlots(left, right), [[2, 2]]);
  assert.deepEqual(left, [[1, 2]]);
  assert.deepEqual(right, [[2, 3]]);
});

test("shared_endpoint_1", () => {
  assert.deepEqual(sharedSlots([], [[1, 4]]), []);
});

test("shared_endpoint_2", () => {
  assert.deepEqual(sharedSlots([[1, 10]], [[2, 3], [4, 5]]), [[2, 3], [4, 5]]);
});
