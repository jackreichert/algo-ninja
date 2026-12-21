import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { insertionSort } = await loadKata(kataDir);

test("is hand written", () => {
  if (process.env.DOJO_REFERENCE === "1") {
    return;
  }
  const source = readFileSync(path.join(kataDir, "solution.js"), "utf8");
  for (const banned of [".sort(", ".toSorted("]) {
    assert.equal(source.includes(banned), false);
  }
});

test("orders and leaves the input", () => {
  const samples = [[], [1], [2, 1], [1, 2, 2, 1], [5, 4, 3, 2, 1], [1, 2, 3], [-2, 0, -2, 5, 3], [3, 3, 3]];
  for (const sample of samples) {
    const snapshot = sample.slice();
    const result = insertionSort(sample);
    assert.deepEqual(result, snapshot.slice().sort((left, right) => left - right));
    assert.deepEqual(sample, snapshot);
    assert.notEqual(result, sample);
  }
});

test("a longer list", () => {
  const values = Array.from({ length: 50 }, (_, index) => ((index * 17) % 61) - 20);
  const snapshot = values.slice();
  const result = insertionSort(values);
  assert.deepEqual(result, snapshot.slice().sort((left, right) => left - right));
  assert.deepEqual(values, snapshot);
  assert.notEqual(result, values);
});

test("test_public_example_1", () => {
  assert.deepEqual(insertionSort([5, 1, 4, 2]), [1, 2, 4, 5]);
});

test("test_public_example_2", () => {
  assert.deepEqual(insertionSort([2, 2, 1]), [1, 2, 2]);
});
