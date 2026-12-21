import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const kata = await loadKata(kataDir);

const { widestHold } = kata;

test("examples_1", () => {
  assert.equal(widestHold([1, 3, 2, 5, 4]), 9);
});

test("examples_2", () => {
  assert.equal(widestHold([2, 1, 2]), 4);
});

test("examples_3", () => {
  assert.equal(widestHold([5]), 0);
});

test("examples_4", () => {
  assert.equal(widestHold([]), 0);
});

test("equals and a tall middle_1", () => {
  assert.equal(widestHold([4, 9, 4]), 8);
});

test("equals and a tall middle_2", () => {
  assert.equal(widestHold([1, 2, 4, 3]), 4);
});

test("negative rejected", () => {
  assert.throws(() => widestHold([1, -1]), Error);
});
