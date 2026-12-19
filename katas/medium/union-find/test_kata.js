import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { UnionFind } = await loadKata(kataDir);

test("uses the structure", () => {
  if (process.env.DOJO_REFERENCE === "1") {
    return;
  }
  const source = readFileSync(path.join(kataDir, "solution.js"), "utf8");
  for (const needle of ['parent']) {
    assert.equal(source.includes(needle), true, 'Store a parent for each item.');
  }
});

test("example", () => {
  const groups = new UnionFind(5);
  assert.equal(groups.count(), 5);
  assert.equal(groups.connected(0, 1), false);
  groups.union(0, 1);
  groups.union(1, 2);
  assert.equal(groups.connected(0, 2), true);
  assert.equal(groups.find(0), groups.find(2));
  assert.equal(groups.count(), 3);
  groups.union(3, 4);
  assert.equal(groups.count(), 2);
  assert.equal(groups.connected(0, 3), false);
});

test("merges down to one group", () => {
  const groups = new UnionFind(6);
  groups.union(0, 1);
  groups.union(2, 3);
  groups.union(1, 2);
  assert.equal(groups.count(), 3);
  assert.equal(groups.connected(0, 3), true);
  assert.equal(groups.connected(0, 4), false);
  groups.union(4, 5);
  assert.equal(groups.count(), 2);
  groups.union(3, 4);
  assert.equal(groups.count(), 1);
  assert.equal(groups.connected(0, 5), true);
  assert.equal(groups.find(0), groups.find(5));
  groups.union(0, 5);
  assert.equal(groups.count(), 1);
});

test("bounds", () => {
  assert.equal(new UnionFind(0).count(), 0);
  assert.throws(() => new UnionFind(-1), Error);
  const groups = new UnionFind(3);
  assert.throws(() => groups.find(-1), Error);
  assert.throws(() => groups.find(3), Error);
  assert.throws(() => groups.union(0, 3), Error);
  assert.throws(() => groups.connected(1, -1), Error);
  assert.equal(groups.count(), 3);
  assert.equal(groups.connected(0, 1), false);
  groups.union(1, 1);
  assert.equal(groups.count(), 3);
});

test("redundant unions preserve count", () => {
  const groups = new UnionFind(4);
  groups.union(0, 1);
  groups.union(2, 3);
  groups.union(1, 3);
  groups.union(3, 0);
  groups.union(2, 2);
  assert.deepEqual(groups.count(), 1);
  assert.deepEqual(groups.connected(0, 2), true);
});
