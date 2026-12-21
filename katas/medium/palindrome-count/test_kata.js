import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { palindromeCount } = await loadKata(kataDir);

test("examples_1", () => {
  assert.equal(palindromeCount("abc"), 3);
});

test("examples_2", () => {
  assert.equal(palindromeCount("aaa"), 6);
});

test("examples_3", () => {
  assert.equal(palindromeCount(""), 0);
});

test("overlaps_1", () => {
  assert.equal(palindromeCount("aa"), 3);
});

test("overlaps_2", () => {
  assert.equal(palindromeCount("aba"), 4);
});
