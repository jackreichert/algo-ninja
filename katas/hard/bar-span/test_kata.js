import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const kata = await loadKata(kataDir);

const { barSpan } = kata;

test("examples", () => {
  assert.equal(barSpan([1, 3, 2, 1]), 4);
  assert.equal(barSpan([2, 1, 2]), 3);
  assert.equal(barSpan([]), 0);
});

test("equals and zeros", () => {
  assert.equal(barSpan([2, 2, 2]), 6);
  assert.equal(barSpan([0, 0]), 0);
  assert.equal(barSpan([4]), 4);
});

test("negative rejected", () => {
  assert.throws(() => barSpan([1, -1]), Error);
});
