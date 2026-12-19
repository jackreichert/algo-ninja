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

test("examples", () => {
  assert.equal(bestStretch([1, -2, 3, 4, -1]), 7);
  assert.equal(bestStretch([-2, -1, -3]), -1);
  assert.equal(bestStretch([4]), 4);
  assert.equal(bestStretch([5, -1, 2]), 6);
});

test("resets after a loss", () => {
  assert.equal(bestStretch([2, -5, 3, 1]), 4);
  assert.equal(bestStretch([-5, 4, -1, 2, -8, 3]), 5);
  assert.equal(bestStretch([1, 2, 3]), 6);
});

test("rejects empty", () => {
  assert.throws(() => bestStretch([]), Error);
});

test("best stretch crosses multiple dips", () => {
  assert.deepEqual(bestStretch([-9, 5, -2, 4, -1, 3, -12]), 9);
});
