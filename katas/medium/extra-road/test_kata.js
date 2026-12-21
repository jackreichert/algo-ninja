import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { extraRoad } = await loadKata(kataDir);

test("uses union find", () => {
  if (process.env.DOJO_REFERENCE === "1") {
    return;
  }
  const source = readFileSync(path.join(kataDir, "solution.js"), "utf8");
  assert.equal(source.includes("parent"), true);
});

test("examples", () => {
  const roads = [[0, 1], [1, 2], [2, 0], [2, 3]];
  assert.deepEqual(extraRoad(4, roads), [2, 0]);
  assert.notEqual(extraRoad(4, roads), roads[2]);
  assert.deepEqual(roads[2], [2, 0]);
});

test("examples_1", () => {
  assert.deepEqual(extraRoad(4, [[0, 1], [1, 2], [0, 2], [2, 3]]), [0, 2]);
});

test("examples_2", () => {
  assert.deepEqual(extraRoad(2, [[0, 1], [0, 1]]), [0, 1]);
});

test("examples_3", () => {
  assert.deepEqual(extraRoad(1, [[0, 0]]), [0, 0]);
});

test("invalid", () => {
  assert.throws(() => extraRoad(0, []), Error);
  assert.throws(() => extraRoad(3, [[0, 1], [1, 2]]), Error);
  assert.throws(() => extraRoad(2, [[0, 2], [0, 1]]), Error);
  assert.throws(() => extraRoad(2, [[0], [0, 1]]), Error);
});

test("reject numeric strings in roads", () => {
  assert.throws(() => extraRoad(1, [[0, "0"]]), Error);
});

test("validate roads after the first cycle", () => {
  assert.throws(() => extraRoad(3, [[0, 1], [1, 0], [2, 3]]), Error);
  assert.throws(() => extraRoad(4, [[0, 1], [1, 0], [2, 3], [3, 2]]), Error);
});

test("test_public_example_1", () => {
  assert.deepEqual(extraRoad(4, [[0, 1], [1, 2], [2, 0], [2, 3]]), [2, 0]);
});
