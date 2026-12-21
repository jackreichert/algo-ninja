import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const kata = await loadKata(kataDir);

const { refundRoute } = kata;

test("examples_1", () => {
  assert.equal(refundRoute(3, [[0, 1, 4], [0, 2, -2]], 0, 2), -2);
});

test("examples_2", () => {
  assert.equal(refundRoute(3, [[0, 1, 1], [1, 2, -1], [2, 1, -1]], 0, 2), null);
});

test("examples_3", () => {
  assert.equal(refundRoute(1, [], 0, 0), 0);
});

test("cycle that misses the goal", () => {
  const roads = [[1, 2, -1], [2, 1, -1]];
  assert.equal(refundRoute(3, roads, 0, 0), 0);
  assert.equal(refundRoute(3, roads, 0, 2), null);
  assert.deepEqual(roads, [[1, 2, -1], [2, 1, -1]]);
});

test("cycle that misses the goal_1", () => {
  assert.equal(refundRoute(2, [[0, 1, -5]], 0, 1), -5);
});

test("cycle that misses the goal_2", () => {
  assert.equal(refundRoute(1, [[0, 0, -1]], 0, 0), null);
});

test("bad roads", () => {
  assert.throws(() => refundRoute(0, [], 0, 0), Error);
  assert.throws(() => refundRoute(2, [[0, 1, 1]], 0, 4), Error);
});

test("test_public_example_3", () => {
  assert.deepEqual(refundRoute(3, [[1, 2, -1], [2, 1, -1]], 0, 0), 0);
});

test("test_public_example_4", () => {
  assert.deepEqual(refundRoute(3, [[1, 2, -1], [2, 1, -1]], 0, 2), null);
});
