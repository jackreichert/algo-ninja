import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const kata = await loadKata(kataDir);

const { risingRun } = kata;

test("examples_1", () => {
  assert.equal(risingRun([3, 1, 2, 1, 8]), 3);
});

test("examples_2", () => {
  assert.equal(risingRun([1, 2, 2, 3]), 3);
});

test("examples_3", () => {
  assert.equal(risingRun([5, 4, 3]), 1);
});

test("examples_4", () => {
  assert.equal(risingRun([]), 0);
});

test("longer_1", () => {
  assert.equal(risingRun([1, 3, 2, 4]), 3);
});

test("longer_2", () => {
  assert.equal(risingRun([1, 1, 1]), 1);
});
