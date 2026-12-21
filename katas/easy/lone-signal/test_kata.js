import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const kata = await loadKata(kataDir);

const { loneSignal } = kata;

test("examples_1", () => {
  assert.equal(loneSignal([7, 3, 5, 3, 7]), 5);
});

test("examples_2", () => {
  assert.equal(loneSignal([4]), 4);
});

test("examples_3", () => {
  assert.equal(loneSignal([0, 0, 8]), 8);
});

test("negatives_1", () => {
  assert.equal(loneSignal([-2, 4, -2]), 4);
});

test("negatives_2", () => {
  assert.equal(loneSignal([9, 9, 1, 2, 2]), 1);
});

test("empty rejected", () => {
  assert.throws(() => loneSignal([]), Error);
});
