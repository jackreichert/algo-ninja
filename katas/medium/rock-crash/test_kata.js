import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { rockCrash } = await loadKata(kataDir);

test("examples_1", () => {
  assert.deepEqual(rockCrash([5, 10, -5]), [5, 10]);
});

test("examples_2", () => {
  assert.deepEqual(rockCrash([8, -8]), []);
});

test("examples_3", () => {
  assert.deepEqual(rockCrash([10, 2, -5]), [10]);
});

test("examples_4", () => {
  assert.deepEqual(rockCrash([-2, -1, 1, 2]), [-2, -1, 1, 2]);
});

test("edges", () => {
  const rocks = [5, 10, -5];
  assert.deepEqual(rockCrash(rocks), [5, 10]);
  assert.deepEqual(rocks, [5, 10, -5]);
});

test("edges_1", () => {
  assert.deepEqual(rockCrash([-5, 5]), [-5, 5]);
});

test("edges_2", () => {
  assert.deepEqual(rockCrash([5, -6, 3]), [-6, 3]);
});
