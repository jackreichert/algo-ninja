import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { digitWords } = await loadKata(kataDir);

test("examples_1", () => {
  assert.deepEqual(digitWords("23"), ["ad", "ae", "af", "bd", "be", "bf", "cd", "ce", "cf"]);
});

test("examples_2", () => {
  assert.deepEqual(digitWords(""), []);
});

test("examples_3", () => {
  assert.deepEqual(digitWords("7"), ["p", "q", "r", "s"]);
});

test("four letters and one key_1", () => {
  assert.deepEqual(digitWords("9"), ["w", "x", "y", "z"]);
});

test("four letters and one key_2", () => {
  assert.deepEqual(digitWords("2"), ["a", "b", "c"]);
});
