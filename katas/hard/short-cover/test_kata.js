import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { shortCover } = await loadKata(kataDir);

test("examples_1", () => {
  assert.equal(shortCover([2, 3, 1, 2, 4, 3], 7), 2);
});

test("examples_2", () => {
  assert.equal(shortCover([1, 1, 1], 4), 0);
});

test("examples_3", () => {
  assert.equal(shortCover([1, 4, 4], 4), 1);
});

test("later window is shorter_1", () => {
  assert.equal(shortCover([1, 2, 3, 4], 6), 2);
});

test("later window is shorter_2", () => {
  assert.equal(shortCover([], 1), 0);
});
