import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { chainCost } = await loadKata(kataDir);

test("examples_1", () => {
  assert.equal(chainCost([30, 35, 15, 5, 10, 20, 25]), 15125);
});

test("examples_2", () => {
  assert.equal(chainCost([10, 20]), 0);
});

test("examples_3", () => {
  assert.equal(chainCost([10, 20, 30]), 6000);
});

test("edges", () => {
  const dims = [40, 20, 30, 10];
  assert.equal(chainCost(dims), 14000);
  assert.deepEqual(dims, [40, 20, 30, 10]);
});
