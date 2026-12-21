import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { missingPositive } = await loadKata(kataDir);

test("examples_1", () => {
  assert.equal(missingPositive([1, 2, 0]), 3);
});

test("examples_2", () => {
  assert.equal(missingPositive([3, 4, -1, 1]), 2);
});

test("examples_3", () => {
  assert.equal(missingPositive([7, 8, 9]), 1);
});

test("examples_4", () => {
  assert.equal(missingPositive([]), 1);
});

test("duplicates_leave_the_hole", () => {
  const values = [1, 1];
  assert.equal(missingPositive(values), 2);
  assert.deepEqual(values, [1, 1]);
});

test("duplicates_leave_the_hole_1", () => {
  assert.equal(missingPositive([2, 2]), 1);
});

test("complete_prefix_and_the_input_stays", () => {
  const values = [3, 4, -1, 1];
  assert.equal(missingPositive(values), 2);
  assert.deepEqual(values, [3, 4, -1, 1]);
});

test("complete_prefix_and_the_input_stays_1", () => {
  assert.equal(missingPositive([1, 2, 3]), 4);
});

test("complete_prefix_and_the_input_stays_2", () => {
  assert.equal(missingPositive([1]), 2);
});
