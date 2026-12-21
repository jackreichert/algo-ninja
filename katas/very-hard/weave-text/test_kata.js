import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { weaveText } = await loadKata(kataDir);

test("examples", () => {
  assert.equal(weaveText("aabcc", "dbbca", "aadbbcbcac"), true);
  assert.equal(weaveText("aabcc", "dbbca", "aadbbbaccc"), false);
  assert.equal(weaveText("", "", ""), true);
});

test("order_and_length", () => {
  assert.equal(weaveText("ab", "cd", "abdc"), false);
  assert.equal(weaveText("a", "", "a"), true);
  assert.equal(weaveText("a", "b", "a"), false);
});
