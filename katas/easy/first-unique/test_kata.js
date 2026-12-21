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

test("test_examples_1", () => {
  assert.equal(firstUnique("abacab"), "c");
});

test("test_examples_2", () => {
  assert.equal(firstUnique("aabb"), null);
});

test("test_examples_3", () => {
  assert.equal(firstUnique(""), null);
});

test("test_examples_4", () => {
  assert.equal(firstUnique("Aa"), "A");
});

test("test_later_unique_and_space_1", () => {
  assert.equal(firstUnique("aabbc"), "c");
});

test("test_later_unique_and_space_2", () => {
  assert.equal(firstUnique("x"), "x");
});

test("test_later_unique_and_space_3", () => {
  assert.equal(firstUnique("  a "), "a");
});

test("test_later_unique_and_space_4", () => {
  assert.equal(firstUnique("zzy"), "y");
});

test("unique supplementary character", () => {
  assert.deepEqual(firstUnique("a😀a"), "😀");
});
