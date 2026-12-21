import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { wordLadder } = await loadKata(kataDir);

test("examples", () => {
  assert.equal(wordLadder("hit", "cog", ["hot", "dot", "dog", "lot", "log", "cog"]), 5);
  const words = ["hot", "dot", "dog", "lot", "log"];
  assert.equal(wordLadder("hit", "cog", words), 0);
  assert.deepEqual(words, ["hot", "dot", "dog", "lot", "log"]);
  assert.equal(wordLadder("a", "c", ["c"]), 2);
});

test("edges", () => {
  assert.equal(wordLadder("hit", "hit", ["hit"]), 1);
  assert.equal(wordLadder("hit", "hit", []), 0);
  assert.equal(wordLadder("a", "b", ["c"]), 0);
  assert.equal(wordLadder("talk", "tall", ["tall"]), 2);
});
