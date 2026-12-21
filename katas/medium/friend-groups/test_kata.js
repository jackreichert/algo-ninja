import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { friendGroups } = await loadKata(kataDir);

test("examples_1", () => {
  assert.equal(friendGroups(5, [[0, 1], [1, 2], [3, 4]]), 2);
});

test("examples_2", () => {
  assert.equal(friendGroups(4, []), 4);
});

test("examples_3", () => {
  assert.equal(friendGroups(1, []), 1);
});

test("triangle is one group_1", () => {
  assert.equal(friendGroups(3, [[0, 1], [1, 2], [0, 2]]), 1);
});

test("triangle is one group_2", () => {
  assert.equal(friendGroups(0, []), 0);
});
