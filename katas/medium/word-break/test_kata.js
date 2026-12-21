import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { wordBreak } = await loadKata(kataDir);

test("examples_1", () => {
  assert.equal(wordBreak("leetcode", ["leet", "code"]), true);
});

test("examples_2", () => {
  assert.equal(wordBreak("catsandog", ["cats", "dog", "sand", "and", "cat"]), false);
});

test("examples_3", () => {
  assert.equal(wordBreak("", ["a"]), true);
});

test("shorter_word_saves_it_1", () => {
  assert.equal(wordBreak("cars", ["car", "ca", "rs"]), true);
});

test("shorter_word_saves_it_2", () => {
  assert.equal(wordBreak("a", []), false);
});
