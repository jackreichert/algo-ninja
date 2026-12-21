import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { splitLoad } = await loadKata(kataDir);

test("examples_1", () => {
  assert.equal(splitLoad([7, 2, 5, 10, 8], 2), 18);
});

test("examples_2", () => {
  assert.equal(splitLoad([1, 2, 3, 4], 4), 4);
});

test("examples_3", () => {
  assert.equal(splitLoad([1, 2, 3, 4], 1), 10);
});

test("uneven split", () => {
  assert.equal(splitLoad([1, 2, 3, 4], 2), 6);
});
