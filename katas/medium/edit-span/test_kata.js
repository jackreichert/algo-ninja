import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const kata = await loadKata(kataDir);

const { editSpan } = kata;

test("examples_1", () => {
  assert.equal(editSpan("kit", "sit"), 1);
});

test("examples_2", () => {
  assert.equal(editSpan("abc", "ac"), 1);
});

test("examples_3", () => {
  assert.equal(editSpan("", "ab"), 2);
});

test("examples_4", () => {
  assert.equal(editSpan("ab", "ab"), 0);
});

test("longer and codepoints_1", () => {
  assert.equal(editSpan("cat", "cast"), 1);
});

test("longer and codepoints_2", () => {
  assert.equal(editSpan("cat", "dog"), 3);
});

test("longer and codepoints_3", () => {
  assert.equal(editSpan("a", ""), 1);
});

test("longer and codepoints_4", () => {
  assert.equal(editSpan("é", "e"), 1);
});

test("longer and codepoints_5", () => {
  assert.equal(editSpan("\uD800\uDC00", "\uD800\uDC00"), 0);
});
