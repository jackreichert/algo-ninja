import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { sharedSpan } = await loadKata(kataDir);

test("examples_1", () => {
  assert.equal(sharedSpan("zxabcdezy", "yzabcdezx"), 6);
});

test("examples_2", () => {
  assert.equal(sharedSpan("abc", "def"), 0);
});

test("examples_3", () => {
  assert.equal(sharedSpan("", "a"), 0);
});

test("contiguous_not_skips_1", () => {
  assert.equal(sharedSpan("ababa", "baba"), 4);
});

test("contiguous_not_skips_2", () => {
  assert.equal(sharedSpan("aaa", "aa"), 2);
});

test("code_points_1", () => {
  assert.equal(sharedSpan("😀", "😀"), 1);
});

test("code_points_2", () => {
  assert.equal(sharedSpan("a😀b", "a😀b"), 3);
});
