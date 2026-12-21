import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { blockReverse } = await loadKata(kataDir);

test("examples_1", () => {
  assert.deepEqual(blockReverse([1, 2, 3, 4, 5], 2), [2, 1, 4, 3, 5]);
});

test("examples_2", () => {
  assert.deepEqual(blockReverse([1, 2, 3, 4, 5], 3), [3, 2, 1, 4, 5]);
});

test("examples_3", () => {
  assert.deepEqual(blockReverse([1, 2, 3], 5), [1, 2, 3]);
});

test("short tail and bad k", () => {
  const values = [1, 2, 3, 4];
  assert.deepEqual(blockReverse(values, 1), [1, 2, 3, 4]);
  assert.deepEqual(values, [1, 2, 3, 4]);
  assert.throws(() => blockReverse([1], 0), Error);
});
