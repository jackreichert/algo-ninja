import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { patternMatch } = await loadKata(kataDir);

test("examples_1", () => {
  assert.equal(patternMatch("aa", "a"), false);
});

test("examples_2", () => {
  assert.equal(patternMatch("aa", "a*"), true);
});

test("examples_3", () => {
  assert.equal(patternMatch("ab", ".*"), true);
});

test("examples_4", () => {
  assert.equal(patternMatch("aab", "c*a*b"), true);
});

test("examples_5", () => {
  assert.equal(patternMatch("mississippi", "mis*is*p*."), false);
});

test("star_may_be_empty_1", () => {
  assert.equal(patternMatch("", "a*"), true);
});

test("star_may_be_empty_2", () => {
  assert.equal(patternMatch("a", ""), false);
});

test("star_may_be_empty_3", () => {
  assert.equal(patternMatch("", ""), true);
});
