import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const kata = await loadKata(kataDir);

const { needleScan } = kata;

test("examples_1", () => {
  assert.equal(needleScan("abcabca", "bca"), 1);
});

test("examples_2", () => {
  assert.equal(needleScan("aaaa", "aa"), 0);
});

test("examples_3", () => {
  assert.equal(needleScan("abc", ""), 0);
});

test("examples_4", () => {
  assert.equal(needleScan("abc", "d"), -1);
});

test("overlap and longer needle_1", () => {
  assert.equal(needleScan("aaa", "aa"), 0);
});

test("overlap and longer needle_2", () => {
  assert.equal(needleScan("abacaba", "aca"), 2);
});

test("overlap and longer needle_3", () => {
  assert.equal(needleScan("abc", "abcd"), -1);
});

test("overlap and longer needle_4", () => {
  assert.equal(needleScan("", ""), 0);
});

test("overlap and longer needle_5", () => {
  assert.equal(needleScan("éé", "é"), 0);
});
