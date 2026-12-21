import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { oneEdit } = await loadKata(kataDir);

test("examples_1", () => {
  assert.equal(oneEdit("pale", "ple"), true);
});

test("examples_2", () => {
  assert.equal(oneEdit("pales", "pale"), true);
});

test("examples_3", () => {
  assert.equal(oneEdit("pale", "bale"), true);
});

test("examples_4", () => {
  assert.equal(oneEdit("pale", "bake"), false);
});

test("examples_5", () => {
  assert.equal(oneEdit("", ""), true);
});

test("examples_6", () => {
  assert.equal(oneEdit("a", ""), true);
});

test("second_mismatch_1", () => {
  assert.equal(oneEdit("ab", "ba"), false);
});

test("second_mismatch_2", () => {
  assert.equal(oneEdit("", "ab"), false);
});

test("second_mismatch_3", () => {
  assert.equal(oneEdit("abc", "abc"), true);
});

test("one_code_point_is_one_edit_1", () => {
  assert.equal(oneEdit("😀", ""), true);
});

test("one_code_point_is_one_edit_2", () => {
  assert.equal(oneEdit("😀a", "a"), true);
});
