import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const kata = await loadKata(kataDir);

const { moldSpread } = kata;

test("examples_1", () => {
  assert.equal(moldSpread([[2, 1], [1, 1]]), 2);
});

test("examples_2", () => {
  assert.equal(moldSpread([[2, 1, 0], [1, 0, 1]]), -1);
});

test("examples_3", () => {
  assert.equal(moldSpread([[0, 2]]), 0);
});

test("examples_4", () => {
  assert.equal(moldSpread([]), 0);
});

test("already done and sealed", () => {
  const original = [[2, 1]];
  assert.equal(moldSpread(original), 1);
  assert.deepEqual(original, [[2, 1]]);
});

test("already done and sealed_1", () => {
  assert.equal(moldSpread([[1]]), -1);
});

test("already done and sealed_2", () => {
  assert.equal(moldSpread([[2, 0], [0, 1]]), -1);
});

test("bad cell", () => {
  assert.throws(() => moldSpread([[2, 3]]), Error);
  assert.throws(() => moldSpread([[1, 1], [1]]), Error);
});

test("test_public_example_6", () => {
  assert.deepEqual(moldSpread([[2, 1]]), 1);
});
