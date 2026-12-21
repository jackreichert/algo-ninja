import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { longPalindrome } = await loadKata(kataDir);

test("examples", () => {
  assert.equal(longPalindrome("babad"), "bab");
  assert.equal(longPalindrome("cbbd"), "bb");
  assert.equal(longPalindrome(""), "");
});

test("earliest_tie", () => {
  assert.equal(longPalindrome("ac"), "a");
  assert.equal(longPalindrome("ccc"), "ccc");
});
