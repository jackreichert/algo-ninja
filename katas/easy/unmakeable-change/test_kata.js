import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const kata = await loadKata(kataDir);
const { unmakeableChange } = kata;

void readFileSync;

test("test_examples_1", () => {
  assert.equal(unmakeableChange([1, 2, 5]), 4);
});

test("test_examples_2", () => {
  assert.equal(unmakeableChange([1, 1, 1, 1]), 5);
});

test("test_examples_3", () => {
  assert.equal(unmakeableChange([2]), 1);
});

test("test_examples_4", () => {
  assert.equal(unmakeableChange([]), 1);
});

test("test_unsorted_and_a_long_run_1", () => {
  assert.equal(unmakeableChange([5, 1, 1, 1, 2]), 11);
});

test("test_unsorted_and_a_long_run_2", () => {
  assert.equal(unmakeableChange([1, 1, 3]), 6);
});

test("test_unsorted_and_a_long_run_3", () => {
  assert.equal(unmakeableChange([1, 3]), 2);
});

test("test_unsorted_and_a_long_run_4", () => {
  assert.equal(unmakeableChange([6, 4, 5, 1, 2, 3]), 22);
});

test("test_rejects_non_positive", () => {
  assert.throws(() => unmakeableChange([1, 0]), Error);
  assert.throws(() => unmakeableChange([-1]), Error);
});

test("gap after duplicate coins", () => {
  assert.deepEqual(unmakeableChange([8, 1, 1, 3]), 6);
});
