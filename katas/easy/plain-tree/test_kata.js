import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { PlainTree } = await loadKata(kataDir);

test("is hand written", () => {
  if (process.env.DOJO_REFERENCE === "1") {
    return;
  }
  const source = readFileSync(path.join(kataDir, "solution.js"), "utf8");
  for (const banned of [".sort", ".toSorted"]) {
    assert.equal(source.includes(banned), false, "Walk the links. The tests reject .sort and .toSorted.");
  }
});

test("example", () => {
  const root = new PlainTree(1);
  root.left(2).left(4);
  root.right(3);
  assert.deepEqual(root.inorder(), [4, 2, 1, 3]);
  assert.equal(root.height(), 3);
});

test("inorder is the shape", () => {
  const root = new PlainTree(2);
  root.left(5);
  root.right(1);
  assert.deepEqual(root.inorder(), [5, 2, 1]);
  assert.equal(root.height(), 2);
});

test("leaf and right spine", () => {
  assert.deepEqual(new PlainTree(8).inorder(), [8]);
  assert.equal(new PlainTree(8).height(), 1);
  const root = new PlainTree(1);
  root.right(2).right(3);
  assert.deepEqual(root.inorder(), [1, 2, 3]);
  assert.equal(root.height(), 3);
});

test("taken side keeps the child", () => {
  const root = new PlainTree(1);
  const child = root.left(2);
  assert.throws(() => root.left(9), Error);
  const right = root.right(3);
  right.right(4);
  assert.throws(() => root.right(8), Error);
  assert.deepEqual(root.inorder(), [2, 1, 3, 4]);
  assert.deepEqual(child.inorder(), [2]);
});
