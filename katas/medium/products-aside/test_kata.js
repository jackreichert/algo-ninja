import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const kata = await loadKata(kataDir);
const { productsAside } = kata;

void readFileSync;

test("test_examples", () => {
  assert.deepEqual(productsAside([1, 2, 3, 4]), [24, 12, 8, 6]);
  assert.deepEqual(productsAside([0, 1, 2]), [2, 0, 0]);
  assert.deepEqual(productsAside([0, 0, 2]), [0, 0, 0]);
  assert.deepEqual(productsAside([]), []);
  assert.deepEqual(productsAside([7]), [1]);
});

test("test_negatives_and_input_unchanged", () => {
  assert.deepEqual(productsAside([-1, 2, -3]), [-6, 3, -2]);
  const values = [2, 3, 4];
  assert.deepEqual(productsAside(values), [12, 8, 6]);
  assert.deepEqual(values, [2, 3, 4]);
});

test("zero with negative factors", () => {
  assert.deepEqual(productsAside([-2, 0, 3]), [0, -6, 0]);
});
