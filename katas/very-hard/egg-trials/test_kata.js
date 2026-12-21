import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { eggTrials } = await loadKata(kataDir);

test("examples_1", () => {
  assert.equal(eggTrials(1, 2), 2);
});

test("examples_2", () => {
  assert.equal(eggTrials(2, 6), 3);
});

test("examples_3", () => {
  assert.equal(eggTrials(3, 14), 4);
});

test("edges_1", () => {
  assert.equal(eggTrials(1, 1), 1);
});

test("edges_2", () => {
  assert.equal(eggTrials(2, 0), 0);
});

test("edges_3", () => {
  assert.equal(eggTrials(2, 7), 4);
});

test("edges_4", () => {
  assert.equal(eggTrials(1, 5), 5);
});
