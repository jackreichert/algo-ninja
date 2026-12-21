import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const kata = await loadKata(kataDir);

const { coveringWindow } = kata;

test("examples_1", () => {
  assert.equal(coveringWindow("xxayybya", "ab"), "bya");
});

test("examples_2", () => {
  assert.equal(coveringWindow("abccba", "ab"), "ab");
});

test("examples_3", () => {
  assert.equal(coveringWindow("abc", "aa"), "");
});

test("examples_4", () => {
  assert.equal(coveringWindow("abc", ""), "");
});

test("copies and leftmost_1", () => {
  assert.equal(coveringWindow("aab", "ab"), "ab");
});

test("copies and leftmost_2", () => {
  assert.equal(coveringWindow("aba", "aa"), "aba");
});

test("copies and leftmost_3", () => {
  assert.equal(coveringWindow("ab", "ba"), "ab");
});

test("copies and leftmost_4", () => {
  assert.equal(coveringWindow("aaaa", "aa"), "aa");
});
