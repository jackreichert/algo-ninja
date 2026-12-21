import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { bitCounts } = await loadKata(kataDir);

test("examples_1", () => {
  assert.deepEqual(bitCounts(2), [0, 1, 1]);
});

test("examples_2", () => {
  assert.deepEqual(bitCounts(5), [0, 1, 1, 2, 1, 2]);
});

test("zero_1", () => {
  assert.deepEqual(bitCounts(0), [0]);
});

test("zero_2", () => {
  assert.deepEqual(bitCounts(1), [0, 1]);
});
