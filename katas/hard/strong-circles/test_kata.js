import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const kata = await loadKata(kataDir);

const { strongCircles } = kata;

test("examples_1", () => {
  assert.deepEqual(strongCircles(4, [[0, 1], [1, 2], [2, 0], [1, 3]]), [[0, 1, 2], [3]]);
});

test("examples_2", () => {
  assert.deepEqual(strongCircles(1, []), [[0]]);
});

test("separate and untouched", () => {
  const roads = [[2, 0], [0, 2]];
  assert.deepEqual(strongCircles(3, roads), [[0, 2], [1]]);
  assert.deepEqual(roads, [[2, 0], [0, 2]]);
});

test("separate and untouched_1", () => {
  assert.deepEqual(strongCircles(2, []), [[0], [1]]);
});

test("bad roads", () => {
  assert.throws(() => strongCircles(0, []), Error);
  assert.throws(() => strongCircles(2, [[0, 9]]), Error);
});

test("test_public_example_2", () => {
  assert.deepEqual(strongCircles(3, [[2, 0], [0, 2]]), [[0, 2], [1]]);
});
