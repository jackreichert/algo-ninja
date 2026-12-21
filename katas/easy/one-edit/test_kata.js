import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { oneEdit } = await loadKata(kataDir);

test("examples", () => {
  assert.equal(oneEdit("pale", "ple"), true);
  assert.equal(oneEdit("pales", "pale"), true);
  assert.equal(oneEdit("pale", "bale"), true);
  assert.equal(oneEdit("pale", "bake"), false);
  assert.equal(oneEdit("", ""), true);
  assert.equal(oneEdit("a", ""), true);
});

test("second_mismatch", () => {
  assert.equal(oneEdit("ab", "ba"), false);
  assert.equal(oneEdit("", "ab"), false);
  assert.equal(oneEdit("abc", "abc"), true);
});

test("one_code_point_is_one_edit", () => {
  assert.equal(oneEdit("😀", ""), true);
  assert.equal(oneEdit("😀a", "a"), true);
});
