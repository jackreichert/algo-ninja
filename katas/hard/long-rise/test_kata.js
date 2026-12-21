import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { longRise } = await loadKata(kataDir);

test("examples_1", () => {
  assert.equal(longRise([10, 9, 2, 5, 3, 7, 101, 18]), 4);
});

test("examples_2", () => {
  assert.equal(longRise([]), 0);
});

test("examples_3", () => {
  assert.equal(longRise([7, 7, 7]), 1);
});

test("strict_and_not_adjacent_1", () => {
  assert.equal(longRise([1, 3, 2, 4]), 3);
});

test("strict_and_not_adjacent_2", () => {
  assert.equal(longRise([4, 3, 2, 1]), 1);
});
