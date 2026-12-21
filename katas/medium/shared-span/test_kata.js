import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { sharedSpan } = await loadKata(kataDir);

test("examples", () => {
  assert.equal(sharedSpan("zxabcdezy", "yzabcdezx"), 6);
  assert.equal(sharedSpan("abc", "def"), 0);
  assert.equal(sharedSpan("", "a"), 0);
});

test("contiguous_not_skips", () => {
  assert.equal(sharedSpan("ababa", "baba"), 4);
  assert.equal(sharedSpan("aaa", "aa"), 2);
});

test("code_points", () => {
  assert.equal(sharedSpan("😀", "😀"), 1);
  assert.equal(sharedSpan("a😀b", "a😀b"), 3);
});
