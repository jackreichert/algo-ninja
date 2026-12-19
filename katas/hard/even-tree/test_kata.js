import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const kata = await loadKata(kataDir);

const { EvenTree } = kata;

function fill(values) {
  const tree = new EvenTree();
  for (const value of values) {
    tree.insert(value);
  }
  return tree;
}

test("is hand written", async () => {
  if (process.env.DOJO_REFERENCE === "1") {
    return;
  }
  const { readFileSync } = await import("node:fs");
  const source = readFileSync(path.join(kataDir, "solution.js"), "utf8");
  for (const banned of [".sort(", ".toSorted("]) {
    assert.equal(source.includes(banned), false, "Write the tree. The tests reject sorting.");
  }
});

test("uses the structure", async () => {
  if (process.env.DOJO_REFERENCE === "1") {
    return;
  }
  const { readFileSync } = await import("node:fs");
  const source = readFileSync(path.join(kataDir, "solution.js"), "utf8");
  for (const needle of ["left", "right"]) {
    assert.equal(source.includes(needle), true, "Each node needs a left child and a right child.");
  }
});

test("four shapes", () => {
  assert.equal(fill([1, 2, 3]).height(), 2);
  assert.deepEqual(fill([1, 2, 3]).inorder(), [1, 2, 3]);
  assert.equal(fill([3, 2, 1]).height(), 2);
  assert.equal(fill([3, 1, 2]).height(), 2);
  assert.deepEqual(fill([3, 1, 2]).inorder(), [1, 2, 3]);
  assert.equal(fill([1, 3, 2]).height(), 2);
  assert.equal(fill([1, 3, 2]).contains(2), true);
  assert.equal(fill([1, 3, 2]).contains(4), false);
});

test("seven and duplicates", () => {
  const tree = fill([1, 2, 3, 4, 5, 6, 7]);
  assert.deepEqual(tree.inorder(), [1, 2, 3, 4, 5, 6, 7]);
  assert.equal(tree.height(), 3);
  tree.insert(4);
  assert.deepEqual(tree.inorder(), [1, 2, 3, 4, 5, 6, 7]);
  assert.equal(tree.height(), 3);
});

test("empty and longer", () => {
  const tree = new EvenTree();
  assert.equal(tree.height(), 0);
  assert.deepEqual(tree.inorder(), []);
  assert.equal(tree.contains(1), false);
  const longer = fill(Array.from({ length: 31 }, (_, index) => index + 1));
  assert.equal(longer.height() <= 6, true);
  assert.equal(longer.contains(31), true);
  assert.equal(longer.contains(0), false);
});
