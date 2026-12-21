import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { longPalindrome } = await loadKata(kataDir);

test("examples_1", () => {
  assert.equal(longPalindrome("babad"), "bab");
});

test("examples_2", () => {
  assert.equal(longPalindrome("cbbd"), "bb");
});

test("examples_3", () => {
  assert.equal(longPalindrome(""), "");
});

test("earliest_tie_1", () => {
  assert.equal(longPalindrome("ac"), "a");
});

test("earliest_tie_2", () => {
  assert.equal(longPalindrome("ccc"), "ccc");
});
