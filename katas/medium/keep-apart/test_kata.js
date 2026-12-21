import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { keepApart } = await loadKata(kataDir);

test("examples", () => {
  assert.deepEqual(keepApart("ababcbacadefegdehijhklij"), [9, 7, 8]);
  assert.deepEqual(keepApart("a"), [1]);
  assert.deepEqual(keepApart("aba"), [3]);
  assert.deepEqual(keepApart("ab"), [1, 1]);
});

test("edges", () => {
  assert.deepEqual(keepApart(""), []);
  assert.deepEqual(keepApart("abac"), [3, 1]);
  assert.deepEqual(keepApart("abc"), [1, 1, 1]);
});
