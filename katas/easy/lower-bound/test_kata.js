import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { lowerBound } = await loadKata(kataDir);

test("examples", () => {
  assert.equal(lowerBound([1, 2, 2, 3], 2), 1);
  assert.equal(lowerBound([1, 2, 2, 3], 4), 4);
  assert.equal(lowerBound([1, 2, 2, 3], 0), 0);
  assert.equal(lowerBound([], 1), 0);
});

test("first equal value", () => {
  assert.equal(lowerBound([1, 2, 2, 3], 3), 3);
  assert.equal(lowerBound([1, 2, 2, 3], 2), 1);
});
