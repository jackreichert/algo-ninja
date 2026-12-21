import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { countedThread } = await loadKata(kataDir);

test("examples_1", () => {
  assert.equal(countedThread("rabbbit", "rabbit"), 3);
});

test("examples_2", () => {
  assert.equal(countedThread("abc", ""), 1);
});

test("examples_3", () => {
  assert.equal(countedThread("", "a"), 0);
});

test("choose_which_copies_1", () => {
  assert.equal(countedThread("babgbag", "bag"), 5);
});

test("choose_which_copies_2", () => {
  assert.equal(countedThread("aaa", "aa"), 3);
});

test("choose_which_copies_3", () => {
  assert.equal(countedThread("", ""), 1);
});

test("many_equal_letters", () => {
  assert.equal(countedThread("a".repeat(57), "a".repeat(25)), 9929472283517787n);
});
