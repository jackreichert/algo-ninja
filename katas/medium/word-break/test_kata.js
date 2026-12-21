import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { wordBreak } = await loadKata(kataDir);

test("examples", () => {
  assert.equal(wordBreak("leetcode", ["leet", "code"]), true);
  assert.equal(wordBreak("catsandog", ["cats", "dog", "sand", "and", "cat"]), false);
  assert.equal(wordBreak("", ["a"]), true);
});

test("shorter_word_saves_it", () => {
  assert.equal(wordBreak("cars", ["car", "ca", "rs"]), true);
  assert.equal(wordBreak("a", []), false);
});
