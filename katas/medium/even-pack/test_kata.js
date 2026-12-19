import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const kata = await loadKata(kataDir);

const { evenPack } = kata;

test("examples", () => {
  assert.equal(evenPack([1, 2, 3]), true);
  assert.equal(evenPack([1, 2, 5]), false);
  assert.equal(evenPack([]), true);
  assert.equal(evenPack([1, 5, 6]), true);
});

test("zeros and odds", () => {
  assert.equal(evenPack([0, 0]), true);
  assert.equal(evenPack([1]), false);
  assert.equal(evenPack([2, 2, 2]), false);
});

test("negative", () => {
  assert.throws(() => evenPack([1, -1]), Error);
});
