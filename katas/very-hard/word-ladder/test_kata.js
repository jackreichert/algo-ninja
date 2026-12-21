import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { wordLadder } = await loadKata(kataDir);

test("examples", () => {
  const words = ["hot", "dot", "dog", "lot", "log"];
  assert.equal(wordLadder("hit", "cog", words), 0);
  assert.deepEqual(words, ["hot", "dot", "dog", "lot", "log"]);
});

test("examples_1", () => {
  assert.equal(wordLadder("hit", "cog", ["hot", "dot", "dog", "lot", "log", "cog"]), 5);
});

test("examples_2", () => {
  assert.equal(wordLadder("a", "c", ["c"]), 2);
});

test("edges_1", () => {
  assert.equal(wordLadder("hit", "hit", ["hit"]), 1);
});

test("edges_2", () => {
  assert.equal(wordLadder("hit", "hit", []), 0);
});

test("edges_3", () => {
  assert.equal(wordLadder("a", "b", ["c"]), 0);
});

test("edges_4", () => {
  assert.equal(wordLadder("talk", "tall", ["tall"]), 2);
});

test("test_public_example_2", () => {
  assert.deepEqual(wordLadder("hit", "cog", ["hot", "dot", "dog", "lot", "log"]), 0);
});
