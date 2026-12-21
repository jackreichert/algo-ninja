import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { starMatch } = await loadKata(kataDir);

test("examples_1", () => {
  assert.equal(starMatch("adceb", "*a*b"), true);
});

test("examples_2", () => {
  assert.equal(starMatch("acdcb", "a*c?b"), false);
});

test("examples_3", () => {
  assert.equal(starMatch("", "*"), true);
});

test("examples_4", () => {
  assert.equal(starMatch("abc", ""), false);
});

test("edges_1", () => {
  assert.equal(starMatch("", ""), true);
});

test("edges_2", () => {
  assert.equal(starMatch("", "?"), false);
});

test("edges_3", () => {
  assert.equal(starMatch("abc", "*"), true);
});

test("edges_4", () => {
  assert.equal(starMatch("abc", "a?c"), true);
});

test("edges_5", () => {
  assert.equal(starMatch("ab", "a"), false);
});
