import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const kata = await loadKata(kataDir);
const { groupedLabels } = kata;

void readFileSync;

test("examples", () => {
  assert.deepEqual(groupedLabels(["eat", "tea", "tan", "ate", "nat", "bat"]), [
    ["eat", "tea", "ate"],
    ["tan", "nat"],
    ["bat"],
  ]);
});

test("examples_1", () => {
  assert.deepEqual(groupedLabels(["", ""]), [["", ""]]);
});

test("examples_2", () => {
  assert.deepEqual(groupedLabels([]), []);
});

test("order case and duplicates_1", () => {
  assert.deepEqual(groupedLabels(["bat", "tab", "act"]), [["bat", "tab"], ["act"]]);
});

test("order case and duplicates_2", () => {
  assert.deepEqual(groupedLabels(["Ab", "bA", "ab"]), [["Ab", "bA"], ["ab"]]);
});

test("order case and duplicates_3", () => {
  assert.deepEqual(groupedLabels(["aa", "aa"]), [["aa", "aa"]]);
});

test("order case and duplicates_4", () => {
  assert.deepEqual(groupedLabels(["a"]), [["a"]]);
});

test("empty labels and repeated letters", () => {
  assert.deepEqual(groupedLabels(["", "aba", "ab", "", "baa"]), [["", ""], ["aba", "baa"], ["ab"]]);
});
