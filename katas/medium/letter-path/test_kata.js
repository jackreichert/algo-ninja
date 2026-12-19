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
  assert.equal(letterPath([["A"]], ""), true);
  assert.deepEqual(board, [["A", "B"], ["C", "D"]]);
});

test("longer path", () => {
  const board = [["A", "B", "C"], ["D", "E", "F"], ["G", "H", "I"]];
  assert.equal(letterPath(board, "ABEHI"), true);
  assert.equal(letterPath(board, "ABEHIA"), false);
  assert.equal(letterPath([], "A"), false);
  assert.equal(letterPath([], ""), true);
});

test("bad board", () => {
  assert.throws(() => letterPath([["A", "BB"]], "A"), Error);
  assert.throws(() => letterPath([["A", "B"], ["C"]], "A"), Error);
});
