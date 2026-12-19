import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const kata = await loadKata(kataDir);
const { quietSum } = kata;

void readFileSync;

test("examples", () => {
  assert.equal(quietSum([2, 7, 9, 3, 1]), 12);
  assert.equal(quietSum([1, 2]), 2);
  assert.equal(quietSum([5]), 5);
  assert.equal(quietSum([]), 0);
});

test("skips", () => {
  assert.equal(quietSum([4, 1, 4]), 8);
  assert.equal(quietSum([0, 0, 0]), 0);
  assert.equal(quietSum([2, 1, 1, 2]), 4);
  assert.equal(quietSum([9, 1, 1, 9]), 18);
});

test("rejects negatives", () => {
  assert.throws(() => quietSum([1, -1, 1]), Error);
});

test("skip a local maximum", () => {
  assert.deepEqual(quietSum([6, 10, 6, 0, 5]), 17);
});
