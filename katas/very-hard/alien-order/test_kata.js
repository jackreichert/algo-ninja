import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { alienOrder } = await loadKata(kataDir);

test("examples", () => {
  assert.equal(alienOrder(["wrt", "wrf", "er", "ett", "rftt"]), "wertf");
  assert.equal(alienOrder(["z", "x"]), "zx");
  assert.equal(alienOrder(["z", "x", "z"]), "");
});

test("ordinary tie and prefix", () => {
  assert.equal(alienOrder(["cba"]), "abc");
  assert.equal(alienOrder(["abc", "ab"]), "");
  assert.equal(alienOrder(["ab", "abc"]), "abc");
  assert.equal(alienOrder(["zb", "za"]), "baz");
});
