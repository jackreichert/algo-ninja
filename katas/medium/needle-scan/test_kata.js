import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const kata = await loadKata(kataDir);

const { needleScan } = kata;

test("examples", () => {
  assert.equal(needleScan("abcabca", "bca"), 1);
  assert.equal(needleScan("aaaa", "aa"), 0);
  assert.equal(needleScan("abc", ""), 0);
  assert.equal(needleScan("abc", "d"), -1);
});

test("overlap and longer needle", () => {
  assert.equal(needleScan("aaa", "aa"), 0);
  assert.equal(needleScan("abacaba", "aca"), 2);
  assert.equal(needleScan("abc", "abcd"), -1);
  assert.equal(needleScan("", ""), 0);
  assert.equal(needleScan("éé", "é"), 0);
});
