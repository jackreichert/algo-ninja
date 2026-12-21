import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const kata = await loadKata(kataDir);
const { minRooms } = kata;

test("test_examples_1", () => {
  assert.equal(minRooms([[0, 30], [5, 10], [15, 20]]), 2);
});

test("test_examples_2", () => {
  assert.equal(minRooms([[1, 2], [2, 3]]), 1);
});

test("test_examples_3", () => {
  assert.equal(minRooms([[1, 5], [2, 6], [3, 7]]), 3);
});

test("test_examples_4", () => {
  assert.equal(minRooms([]), 0);
});

test("test_nested_unsorted_and_negative_1", () => {
  assert.equal(minRooms([[2, 3], [1, 10]]), 2);
});

test("test_nested_unsorted_and_negative_2", () => {
  assert.equal(minRooms([[7, 10], [2, 4]]), 1);
});

test("test_nested_unsorted_and_negative_3", () => {
  assert.equal(minRooms([[-2, 0], [-1, 1], [0, 2]]), 2);
});

test("test_same_start_and_zero_length_1", () => {
  assert.equal(minRooms([[1, 4], [1, 2], [1, 3]]), 3);
});

test("test_same_start_and_zero_length_2", () => {
  assert.equal(minRooms([[1, 1], [1, 2]]), 1);
});

test("test_same_start_and_zero_length_3", () => {
  assert.equal(minRooms([[5, 5]]), 1);
});

test("test_same_start_and_zero_length_4", () => {
  assert.equal(minRooms([[1, 2], [2, 2], [2, 3]]), 1);
});

test("test_rejects_reversed_range", () => {
  assert.throws(() => minRooms([[3, 1]]), Error);
});

test("zero length meetings at an occupied time", () => {
  assert.deepEqual(minRooms([[0, 5], [2, 4], [2, 2], [2, 2]]), 2);
});
