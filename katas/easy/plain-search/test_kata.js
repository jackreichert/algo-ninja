import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const kata = await loadKata(kataDir);
const { plainSearch } = kata;

void readFileSync;

test("test_examples", () => {
  assert.equal(plainSearch([1, 3, 5, 7, 9], 7), 3);
  assert.equal(plainSearch([1, 3, 5, 7, 9], 2), -1);
  assert.equal(plainSearch([], 1), -1);
  assert.equal(plainSearch([4], 4), 0);
});

test("test_ends_and_even_length", () => {
  const values = [1, 3, 5, 7, 9];
  assert.equal(plainSearch(values, 1), 0);
  assert.equal(plainSearch(values, 9), 4);
  assert.equal(plainSearch(values, 4), -1);
  assert.equal(plainSearch([2, 4, 6, 8], 6), 2);
  assert.equal(plainSearch([2, 4, 6, 8], 8), 3);
  assert.equal(plainSearch([2, 4], 2), 0);
});

test("missing between adjacent values", () => {
  assert.deepEqual(plainSearch([-1, 1], 0), -1);
});
