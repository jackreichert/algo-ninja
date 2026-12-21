import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const kata = await loadKata(kataDir);

const { evenPack } = kata;

test("examples_1", () => {
  assert.equal(evenPack([1, 2, 3]), true);
});

test("examples_2", () => {
  assert.equal(evenPack([1, 2, 5]), false);
});

test("examples_3", () => {
  assert.equal(evenPack([]), true);
});

test("examples_4", () => {
  assert.equal(evenPack([1, 5, 6]), true);
});

test("zeros and odds_1", () => {
  assert.equal(evenPack([0, 0]), true);
});

test("zeros and odds_2", () => {
  assert.equal(evenPack([1]), false);
});

test("zeros and odds_3", () => {
  assert.equal(evenPack([2, 2, 2]), false);
});

test("negative", () => {
  assert.throws(() => evenPack([1, -1]), Error);
});
