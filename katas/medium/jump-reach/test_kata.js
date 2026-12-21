import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { jumpReach } = await loadKata(kataDir);

test("examples_1", () => {
  assert.equal(jumpReach([2, 3, 1, 1, 4]), true);
});

test("examples_2", () => {
  assert.equal(jumpReach([3, 2, 1, 0, 4]), false);
});

test("examples_3", () => {
  assert.equal(jumpReach([0]), true);
});

test("examples_4", () => {
  assert.equal(jumpReach([]), false);
});

test("zero_blocks_1", () => {
  assert.equal(jumpReach([1, 0, 0]), false);
});

test("zero_blocks_2", () => {
  assert.equal(jumpReach([2, 0, 0]), true);
});
