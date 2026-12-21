import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { fleetTime } = await loadKata(kataDir);

test("examples", () => {
  const position = [10, 8, 0, 5, 3];
  const speed = [2, 4, 1, 1, 3];
  assert.equal(fleetTime(12, position, speed), 3);
  assert.deepEqual(position, [10, 8, 0, 5, 3]);
  assert.deepEqual(speed, [2, 4, 1, 1, 3]);
});

test("examples_1", () => {
  assert.equal(fleetTime(10, [3], [3]), 1);
});

test("examples_2", () => {
  assert.equal(fleetTime(10, [6, 8], [3, 2]), 2);
});

test("edges_1", () => {
  assert.equal(fleetTime(10, [8, 6], [2, 4]), 1);
});

test("edges_2", () => {
  assert.equal(fleetTime(10, [0, 2], [1, 1]), 2);
});

test("edges_3", () => {
  assert.equal(fleetTime(9007199254740990, [0, 1], [3, 3]), 2);
});

test("test_public_example_1", () => {
  assert.deepEqual(fleetTime(12, [10, 8, 0, 5, 3], [2, 4, 1, 1, 3]), 3);
});
