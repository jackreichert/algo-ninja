import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { keepApart } = await loadKata(kataDir);

test("examples_1", () => {
  assert.deepEqual(keepApart("ababcbacadefegdehijhklij"), [9, 7, 8]);
});

test("examples_2", () => {
  assert.deepEqual(keepApart("a"), [1]);
});

test("examples_3", () => {
  assert.deepEqual(keepApart("aba"), [3]);
});

test("examples_4", () => {
  assert.deepEqual(keepApart("ab"), [1, 1]);
});

test("edges_1", () => {
  assert.deepEqual(keepApart(""), []);
});

test("edges_2", () => {
  assert.deepEqual(keepApart("abac"), [3, 1]);
});

test("edges_3", () => {
  assert.deepEqual(keepApart("abc"), [1, 1, 1]);
});
