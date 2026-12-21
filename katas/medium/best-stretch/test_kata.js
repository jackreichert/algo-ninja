import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const kata = await loadKata(kataDir);
const { bestStretch } = kata;

void readFileSync;

test("examples_1", () => {
  assert.equal(bestStretch([1, -2, 3, 4, -1]), 7);
});

test("examples_2", () => {
  assert.equal(bestStretch([-2, -1, -3]), -1);
});

test("examples_3", () => {
  assert.equal(bestStretch([4]), 4);
});

test("examples_4", () => {
  assert.equal(bestStretch([5, -1, 2]), 6);
});

test("resets after a loss_1", () => {
  assert.equal(bestStretch([2, -5, 3, 1]), 4);
});

test("resets after a loss_2", () => {
  assert.equal(bestStretch([-5, 4, -1, 2, -8, 3]), 5);
});

test("resets after a loss_3", () => {
  assert.equal(bestStretch([1, 2, 3]), 6);
});

test("rejects empty", () => {
  assert.throws(() => bestStretch([]), Error);
});

test("best stretch crosses multiple dips", () => {
  assert.deepEqual(bestStretch([-9, 5, -2, 4, -1, 3, -12]), 9);
});
