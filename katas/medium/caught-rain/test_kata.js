import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const kata = await loadKata(kataDir);

const { caughtRain } = kata;

test("examples", () => {
  assert.equal(caughtRain([2, 0, 1, 0, 3]), 5);
  assert.equal(caughtRain([3, 0, 0, 3]), 6);
  assert.equal(caughtRain([1, 2, 3]), 0);
  assert.equal(caughtRain([1, 0, 4, 0, 2]), 3);
  assert.equal(caughtRain([2, 0, 3, 0, 4, 0, 2]), 7);
  assert.equal(caughtRain([]), 0);
});

test("flat and single dip", () => {
  assert.equal(caughtRain([2, 2, 2]), 0);
  assert.equal(caughtRain([4, 1, 4]), 3);
});

test("negative rejected", () => {
  assert.throws(() => caughtRain([1, -2, 1]), Error);
});
