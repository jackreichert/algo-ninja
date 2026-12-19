import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { SearchTree } = await loadKata(kataDir);

test("is hand written", () => {
  if (process.env.DOJO_REFERENCE === "1") {
    return;
  }
  const source = readFileSync(path.join(kataDir, "solution.js"), "utf8");
  for (const banned of ['.sort(', '.toSorted(']) {
    assert.equal(source.includes(banned), false, 'Write the tree. The tests reject sorting.');
  }
});

test("uses the structure", () => {
  if (process.env.DOJO_REFERENCE === "1") {
    return;
  }
  const source = readFileSync(path.join(kataDir, "solution.js"), "utf8");
  for (const needle of ['left', 'right']) {
    assert.equal(source.includes(needle), true, 'Each node needs a left child and a right child.');
  }
});

test("example", () => {
  const tree = new SearchTree();
  for (const value of [5, 3, 7, 2, 4]) {
    tree.insert(value);
  }
  assert.equal(tree.contains(4), true);
  assert.equal(tree.contains(6), false);
  assert.deepEqual(tree.inorder(), [2, 3, 4, 5, 7]);
  assert.equal(tree.size(), 5);
  tree.delete(3);
  assert.deepEqual(tree.inorder(), [2, 4, 5, 7]);
  assert.equal(tree.size(), 4);
  assert.equal(tree.contains(3), false);
});

test("delete shapes", () => {
  const tree = new SearchTree();
  for (const value of [8, 3, 10, 1, 6, 14, 4, 7, 13]) {
    tree.insert(value);
  }
  assert.deepEqual(tree.inorder(), [1, 3, 4, 6, 7, 8, 10, 13, 14]);
  assert.equal(tree.size(), 9);

  tree.delete(3);
  assert.deepEqual(tree.inorder(), [1, 4, 6, 7, 8, 10, 13, 14]);
  assert.equal(tree.size(), 8);

  tree.delete(14);
  assert.deepEqual(tree.inorder(), [1, 4, 6, 7, 8, 10, 13]);
  assert.equal(tree.size(), 7);

  tree.delete(1);
  assert.deepEqual(tree.inorder(), [4, 6, 7, 8, 10, 13]);
  assert.equal(tree.size(), 6);

  tree.delete(8);
  assert.deepEqual(tree.inorder(), [4, 6, 7, 10, 13]);
  assert.equal(tree.size(), 5);
  assert.equal(tree.contains(8), false);
  assert.equal(tree.contains(10), true);

  tree.delete(100);
  assert.equal(tree.size(), 5);
  assert.deepEqual(tree.inorder(), [4, 6, 7, 10, 13]);
});

test("duplicates and empty", () => {
  const tree = new SearchTree();
  assert.deepEqual(tree.inorder(), []);
  assert.equal(tree.size(), 0);
  assert.equal(tree.contains(2), false);
  tree.delete(2);
  assert.equal(tree.size(), 0);
  tree.insert(2);
  tree.insert(2);
  assert.equal(tree.size(), 1);
  assert.deepEqual(tree.inorder(), [2]);
  tree.delete(2);
  assert.equal(tree.size(), 0);
  assert.deepEqual(tree.inorder(), []);
  assert.equal(tree.contains(2), false);
});

test("deep unbalanced tree", () => {
  const tree = new SearchTree();
  for (let value = 0; value < 1500; value += 1) {
    tree.insert(value);
  }
  tree.delete(1499);
  assert.deepEqual(tree.inorder(), Array.from({ length: 1499 }, (_, i) => i));
});

test("successor retains right child", () => {
  const tree = new SearchTree();
  tree.insert(5);
  tree.insert(2);
  tree.insert(9);
  tree.insert(7);
  tree.insert(8);
  tree.delete(5);
  assert.deepEqual(tree.inorder(), [2, 7, 8, 9]);
  assert.deepEqual(tree.size(), 4);
});
