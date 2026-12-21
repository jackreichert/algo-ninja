import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { patternMatch } = await loadKata(kataDir);

test("examples", () => {
  assert.equal(patternMatch("aa", "a"), false);
  assert.equal(patternMatch("aa", "a*"), true);
  assert.equal(patternMatch("ab", ".*"), true);
  assert.equal(patternMatch("aab", "c*a*b"), true);
  assert.equal(patternMatch("mississippi", "mis*is*p*."), false);
});

test("star_may_be_empty", () => {
  assert.equal(patternMatch("", "a*"), true);
  assert.equal(patternMatch("a", ""), false);
  assert.equal(patternMatch("", ""), true);
});
