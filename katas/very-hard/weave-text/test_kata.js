import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { weaveText } = await loadKata(kataDir);

test("examples_1", () => {
  assert.equal(weaveText("aabcc", "dbbca", "aadbbcbcac"), true);
});

test("examples_2", () => {
  assert.equal(weaveText("aabcc", "dbbca", "aadbbbaccc"), false);
});

test("examples_3", () => {
  assert.equal(weaveText("", "", ""), true);
});

test("order_and_length_1", () => {
  assert.equal(weaveText("ab", "cd", "abdc"), false);
});

test("order_and_length_2", () => {
  assert.equal(weaveText("a", "", "a"), true);
});

test("order_and_length_3", () => {
  assert.equal(weaveText("a", "b", "a"), false);
});
