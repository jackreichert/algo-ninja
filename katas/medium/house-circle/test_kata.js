import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { houseCircle } = await loadKata(kataDir);

test("examples_1", () => {
  assert.equal(houseCircle([2, 3, 2]), 3);
});

test("examples_2", () => {
  assert.equal(houseCircle([1, 2, 3, 1]), 4);
});

test("examples_3", () => {
  assert.equal(houseCircle([5]), 5);
});

test("examples_4", () => {
  assert.equal(houseCircle([]), 0);
});

test("ends_are_neighbors_1", () => {
  assert.equal(houseCircle([5, 1, 5]), 5);
});

test("ends_are_neighbors_2", () => {
  assert.equal(houseCircle([1, 2]), 2);
});
