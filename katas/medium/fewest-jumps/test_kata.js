import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { fewestJumps } = await loadKata(kataDir);

test("examples_1", () => {
  assert.equal(fewestJumps([2, 3, 1, 1, 4]), 2);
});

test("examples_2", () => {
  assert.equal(fewestJumps([2, 1]), 1);
});

test("examples_3", () => {
  assert.equal(fewestJumps([0]), 0);
});

test("window_not_steps_1", () => {
  assert.equal(fewestJumps([3, 1, 1, 1]), 1);
});

test("window_not_steps_2", () => {
  assert.equal(fewestJumps([1, 1, 1]), 2);
});
