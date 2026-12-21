import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { majorityMark } = await loadKata(kataDir);

test("examples_1", () => {
  assert.equal(majorityMark([3, 2, 3]), 3);
});

test("examples_2", () => {
  assert.equal(majorityMark([2, 2, 1, 1, 1, 2, 2]), 2);
});

test("single_value", () => {
  const values = [7];
  assert.equal(majorityMark(values), 7);
  assert.deepEqual(values, [7]);
});

test("majority_is_not_an_endpoint", () => {
  const values = [1, 2, 2, 2, 3];
  assert.equal(majorityMark(values), 2);
  assert.deepEqual(values, [1, 2, 2, 2, 3]);
});
