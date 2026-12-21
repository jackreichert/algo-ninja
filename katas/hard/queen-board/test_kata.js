import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { queenBoard } = await loadKata(kataDir);

test("examples_1", () => {
  assert.equal(queenBoard(4), 2);
});

test("examples_2", () => {
  assert.equal(queenBoard(1), 1);
});

test("examples_3", () => {
  assert.equal(queenBoard(2), 0);
});

test("examples_4", () => {
  assert.equal(queenBoard(8), 92);
});

test("examples_5", () => {
  assert.equal(queenBoard(0), 1);
});

test("edges_1", () => {
  assert.equal(queenBoard(3), 0);
});

test("edges_2", () => {
  assert.equal(queenBoard(5), 10);
});
