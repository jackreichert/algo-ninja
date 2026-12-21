import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const kata = await loadKata(kataDir);

const { letterPath } = kata;

test("examples", () => {
  const board = [["A", "B"], ["C", "D"]];
  assert.equal(letterPath(board, "ABD"), true);
  assert.equal(letterPath(board, "ABC"), false);
  assert.equal(letterPath(board, "ABA"), false);
  assert.deepEqual(board, [["A", "B"], ["C", "D"]]);
});

test("examples_1", () => {
  assert.equal(letterPath([["A"]], ""), true);
});

test("longer path", () => {
  const board = [["A", "B", "C"], ["D", "E", "F"], ["G", "H", "I"]];
  assert.equal(letterPath(board, "ABEHI"), true);
  assert.equal(letterPath(board, "ABEHIA"), false);
});

test("longer path_1", () => {
  assert.equal(letterPath([], "A"), false);
});

test("longer path_2", () => {
  assert.equal(letterPath([], ""), true);
});

test("bad board", () => {
  assert.throws(() => letterPath([["A", "BB"]], "A"), Error);
  assert.throws(() => letterPath([["A", "B"], ["C"]], "A"), Error);
});

test("test_public_example_1", () => {
  assert.deepEqual(letterPath([["A", "B"], ["C", "D"]], "ABD"), true);
});

test("test_public_example_2", () => {
  assert.deepEqual(letterPath([["A", "B"], ["C", "D"]], "ABC"), false);
});

test("test_public_example_3", () => {
  assert.deepEqual(letterPath([["A", "B"], ["C", "D"]], "ABA"), false);
});

test("test_public_example_7", () => {
  assert.deepEqual(letterPath([["A", "B", "C"], ["D", "E", "F"], ["G", "H", "I"]], "ABEHI"), true);
});

test("test_public_example_8", () => {
  assert.deepEqual(letterPath([["A", "B", "C"], ["D", "E", "F"], ["G", "H", "I"]], "ABEHIA"), false);
});
