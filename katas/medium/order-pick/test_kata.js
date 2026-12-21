import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { orderPick } = await loadKata(kataDir);

test("examples_1", () => {
  assert.equal(orderPick([3, 2, 1, 5, 6, 4], 2), 2);
});

test("examples_2", () => {
  assert.equal(orderPick([3, 2, 3, 1, 2, 4, 5, 5, 6], 4), 3);
});

test("examples_3", () => {
  assert.equal(orderPick([1], 1), 1);
});

test("leaves the list unsorted", () => {
  const values = [3, 2, 1, 5, 6, 4];
  assert.equal(orderPick(values, 1), 1);
  assert.equal(orderPick(values, 6), 6);
  assert.deepEqual(values, [3, 2, 1, 5, 6, 4]);
});
