import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { balloonBurst } = await loadKata(kataDir);

test("examples_1", () => {
  assert.equal(balloonBurst([3, 1, 5, 8]), 167);
});

test("examples_2", () => {
  assert.equal(balloonBurst([1, 5]), 10);
});

test("examples_3", () => {
  assert.equal(balloonBurst([]), 0);
});

test("edges", () => {
  const nums = [3, 1, 5, 8];
  assert.equal(balloonBurst(nums), 167);
  assert.deepEqual(nums, [3, 1, 5, 8]);
});

test("edges_1", () => {
  assert.equal(balloonBurst([8]), 8);
});
