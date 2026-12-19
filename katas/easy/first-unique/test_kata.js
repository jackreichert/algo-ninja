import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const kata = await loadKata(kataDir);
const { firstUnique } = kata;

void readFileSync;

test("test_examples", () => {
  assert.equal(firstUnique("abacab"), "c");
  assert.equal(firstUnique("aabb"), null);
  assert.equal(firstUnique(""), null);
  assert.equal(firstUnique("Aa"), "A");
});

test("test_later_unique_and_space", () => {
  assert.equal(firstUnique("aabbc"), "c");
  assert.equal(firstUnique("x"), "x");
  assert.equal(firstUnique("  a "), "a");
  assert.equal(firstUnique("zzy"), "y");
});

test("unique supplementary character", () => {
  assert.deepEqual(firstUnique("a😀a"), "😀");
});
