import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { bridgeRoads } = await loadKata(kataDir);

test("examples_1", () => {
  assert.deepEqual(bridgeRoads(4, [[0, 1], [1, 2], [2, 0], [1, 3]]), [[1, 3]]);
});

test("examples_2", () => {
  assert.deepEqual(bridgeRoads(2, [[0, 1], [0, 1]]), []);
});

test("line and a separate bridge", () => {
  const roads = [[2, 1], [1, 0]];
  assert.deepEqual(bridgeRoads(3, roads), [[0, 1], [1, 2]]);
  assert.deepEqual(roads, [[2, 1], [1, 0]]);
});

test("line and a separate bridge_1", () => {
  assert.deepEqual(bridgeRoads(3, [[0, 1], [1, 2]]), [[0, 1], [1, 2]]);
});

test("line and a separate bridge_2", () => {
  assert.deepEqual(bridgeRoads(5, [[0, 1], [1, 2], [2, 0], [3, 4]]), [[3, 4]]);
});
