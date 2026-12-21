import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { rotatedMin } = await loadKata(kataDir);

test("examples_1", () => {
  assert.equal(rotatedMin([3, 4, 5, 1, 2]), 1);
});

test("examples_2", () => {
  assert.equal(rotatedMin([2, 1]), 1);
});

test("examples_3", () => {
  assert.equal(rotatedMin([1]), 1);
});

test("examples_4", () => {
  assert.equal(rotatedMin([1, 2, 3]), 1);
});

test("pivot near the end_1", () => {
  assert.equal(rotatedMin([4, 5, 6, 7, 0, 1, 2]), 0);
});

test("pivot near the end_2", () => {
  assert.equal(rotatedMin([2, 3, 4, 5, 1]), 1);
});
