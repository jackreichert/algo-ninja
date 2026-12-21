import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { boardWords } = await loadKata(kataDir);

test("examples", () => {
  const board = [
    ["o", "a", "a", "n"],
    ["e", "t", "a", "e"],
    ["i", "h", "k", "r"],
    ["i", "f", "l", "v"],
  ];
  const kept = board.map((row) => row.slice());
  assert.deepEqual(boardWords(board, ["oath", "pea", "eat", "rain"]), ["eat", "oath"]);
  assert.deepEqual(board, kept);
});

test("once_and_empty", () => {
  const board = [["a", "b"], ["c", "d"]];
  assert.deepEqual(boardWords(board, ["abdc", "ab", "ab", "aa"]), ["ab", "abdc"]);
});

test("once_and_empty_1", () => {
  assert.deepEqual(boardWords([], ["a"]), []);
});

test("test_public_example_1", () => {
  assert.deepEqual(boardWords([["o", "a", "a", "n"], ["e", "t", "a", "e"], ["i", "h", "k", "r"], ["i", "f", "l", "v"]], ["oath", "pea", "eat", "rain"]), ["eat", "oath"]);
});
