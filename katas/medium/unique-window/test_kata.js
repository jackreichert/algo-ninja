import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const kata = await loadKata(kataDir);
const { longestUniqueSpan } = kata;

void readFileSync;

test("test_examples_1", () => {
  assert.equal(longestUniqueSpan("abcabcbb"), 3);
});

test("test_examples_2", () => {
  assert.equal(longestUniqueSpan("bbbb"), 1);
});

test("test_examples_3", () => {
  assert.equal(longestUniqueSpan("pwwkew"), 3);
});

test("test_examples_4", () => {
  assert.equal(longestUniqueSpan(""), 0);
});

test("test_examples_5", () => {
  assert.equal(longestUniqueSpan("abba"), 2);
});

test("test_edges_1", () => {
  assert.equal(longestUniqueSpan("a"), 1);
});

test("test_edges_2", () => {
  assert.equal(longestUniqueSpan("abcdef"), 6);
});

test("test_edges_3", () => {
  assert.equal(longestUniqueSpan("dvdf"), 3);
});

test("test_edges_4", () => {
  assert.equal(longestUniqueSpan("a b a"), 3);
});

test("test_edges_5", () => {
  assert.equal(longestUniqueSpan("Aa"), 2);
});

test("test_repeat_behind_the_window_does_not_shrink_it_1", () => {
  assert.equal(longestUniqueSpan("abca"), 3);
});

test("test_repeat_behind_the_window_does_not_shrink_it_2", () => {
  // In "tmmzuxt", the repeated m pushes the first t outside the window.
  assert.equal(longestUniqueSpan("tmmzuxt"), 5);
});

test("repeated supplementary character", () => {
  assert.deepEqual(longestUniqueSpan("😀a😀b"), 3);
});
