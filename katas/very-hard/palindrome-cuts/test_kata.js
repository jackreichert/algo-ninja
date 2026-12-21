import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { palindromeCuts } = await loadKata(kataDir);

test("examples_1", () => {
  assert.equal(palindromeCuts("aab"), 1);
});

test("examples_2", () => {
  assert.equal(palindromeCuts("a"), 0);
});

test("examples_3", () => {
  assert.equal(palindromeCuts("abab"), 1);
});

test("already_or_all_singles_1", () => {
  assert.equal(palindromeCuts(""), 0);
});

test("already_or_all_singles_2", () => {
  assert.equal(palindromeCuts("aaa"), 0);
});

test("already_or_all_singles_3", () => {
  assert.equal(palindromeCuts("abc"), 2);
});
