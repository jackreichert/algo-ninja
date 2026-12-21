import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { consecutiveRun } = await loadKata(kataDir);

test("examples_1", () => {
  assert.equal(consecutiveRun([100, 4, 200, 1, 3, 2]), 4);
});

test("examples_2", () => {
  assert.equal(consecutiveRun([0]), 1);
});

test("examples_3", () => {
  assert.equal(consecutiveRun([]), 0);
});

test("duplicates_do_not_extend", () => {
  const values = [1, 1, 1];
  assert.equal(consecutiveRun(values), 1);
  assert.deepEqual(values, [1, 1, 1]);
});

test("duplicates_do_not_extend_1", () => {
  assert.equal(consecutiveRun([9, 1, 8, 2]), 2);
});

test("negatives_and_the_input_stays", () => {
  const values = [100, 4, 200, 1, 3, 2];
  assert.equal(consecutiveRun(values), 4);
  assert.deepEqual(values, [100, 4, 200, 1, 3, 2]);
});

test("negatives_and_the_input_stays_1", () => {
  assert.equal(consecutiveRun([-5, -4, -3]), 3);
});

test("negatives_and_the_input_stays_2", () => {
  assert.equal(consecutiveRun([-2, -1, 0, 1]), 4);
});
