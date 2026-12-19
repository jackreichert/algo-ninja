import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const kata = await loadKata(kataDir);
const { PrefixTree } = kata;

test("prefix is not a word until inserted", () => {
  const tree = new PrefixTree();
  assert.equal(tree.startsWith(""), true);
  assert.equal(tree.contains(""), false);
  assert.equal(tree.contains("app"), false);
  assert.equal(tree.startsWith("app"), false);
  tree.insert("apple");
  assert.equal(tree.contains("apple"), true);
  assert.equal(tree.contains("app"), false);
  assert.equal(tree.startsWith("app"), true);
  assert.equal(tree.startsWith("apple"), true);
  assert.equal(tree.startsWith("b"), false);
  tree.insert("app");
  assert.equal(tree.contains("app"), true);
  assert.equal(tree.contains("apple"), true);
});

test("empty word", () => {
  const tree = new PrefixTree();
  tree.insert("");
  assert.equal(tree.contains(""), true);
  assert.equal(tree.startsWith(""), true);
  assert.equal(tree.contains("a"), false);
});

void readFileSync;

test("insert prefix after longer word", () => {
  const tree = new PrefixTree();
  tree.insert("cart");
  tree.insert("car");
  tree.insert("car");
  assert.deepEqual(tree.contains("cart"), true);
  assert.deepEqual(tree.contains("car"), true);
  assert.deepEqual(tree.startsWith("ca"), true);
  assert.deepEqual(tree.contains("ca"), false);
});
