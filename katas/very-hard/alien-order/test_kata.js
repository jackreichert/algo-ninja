import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { alienOrder } = await loadKata(kataDir);

test("examples_1", () => {
  assert.equal(alienOrder(["wrt", "wrf", "er", "ett", "rftt"]), "wertf");
});

test("examples_2", () => {
  assert.equal(alienOrder(["z", "x"]), "zx");
});

test("examples_3", () => {
  assert.equal(alienOrder(["z", "x", "z"]), "");
});

test("ordinary tie and prefix_1", () => {
  assert.equal(alienOrder(["cba"]), "abc");
});

test("ordinary tie and prefix_2", () => {
  assert.equal(alienOrder(["abc", "ab"]), "");
});

test("ordinary tie and prefix_3", () => {
  assert.equal(alienOrder(["ab", "abc"]), "abc");
});

test("ordinary tie and prefix_4", () => {
  assert.equal(alienOrder(["zb", "za"]), "baz");
});
