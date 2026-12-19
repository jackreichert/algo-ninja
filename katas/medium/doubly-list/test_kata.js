import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { DoublyList } = await loadKata(kataDir);

test("is hand written", () => {
  if (process.env.DOJO_REFERENCE === "1") {
    return;
  }
  const source = readFileSync(path.join(kataDir, "solution.js"), "utf8");
  for (const banned of ['deque']) {
    assert.equal(source.includes(banned), false, 'Write the nodes. The tests reject deque.');
  }
});

test("uses the structure", () => {
  if (process.env.DOJO_REFERENCE === "1") {
    return;
  }
  const source = readFileSync(path.join(kataDir, "solution.js"), "utf8");
  for (const needle of ['prev', 'next']) {
    assert.equal(source.includes(needle), true, 'Each node needs prev and next links.');
  }
});

test("example", () => {
  const nodes = new DoublyList();
  nodes.append(1);
  nodes.append(2);
  nodes.prepend(0);
  assert.deepEqual(nodes.toList(), [0, 1, 2]);
  assert.deepEqual(nodes.toReversed(), [2, 1, 0]);
  assert.equal(nodes.delete(1), true);
  assert.deepEqual(nodes.toList(), [0, 2]);
  assert.deepEqual(nodes.toReversed(), [2, 0]);
});

test("delete ends and duplicates", () => {
  const nodes = new DoublyList();
  nodes.append(1);
  nodes.append(1);
  nodes.append(2);
  assert.equal(nodes.delete(1), true);
  assert.deepEqual(nodes.toList(), [1, 2]);
  assert.deepEqual(nodes.toReversed(), [2, 1]);
  assert.equal(nodes.delete(1), true);
  assert.deepEqual(nodes.toList(), [2]);
  assert.deepEqual(nodes.toReversed(), [2]);
  assert.equal(nodes.delete(2), true);
  assert.deepEqual(nodes.toList(), []);
  assert.deepEqual(nodes.toReversed(), []);
  assert.equal(nodes.delete(2), false);
  nodes.prepend(3);
  nodes.append(4);
  assert.deepEqual(nodes.toList(), [3, 4]);
  assert.deepEqual(nodes.toReversed(), [4, 3]);
  assert.equal(nodes.delete(4), true);
  assert.deepEqual(nodes.toList(), [3]);
  assert.deepEqual(nodes.toReversed(), [3]);
});

test("empty", () => {
  const nodes = new DoublyList();
  assert.deepEqual(nodes.toList(), []);
  assert.deepEqual(nodes.toReversed(), []);
  assert.equal(nodes.delete(1), false);
  nodes.prepend(5);
  assert.deepEqual(nodes.toList(), [5]);
  assert.deepEqual(nodes.toReversed(), [5]);
});

test("reuse after removing last node", () => {
  const items = new DoublyList();
  items.append(1);
  assert.deepEqual(items.delete(1), true);
  items.prepend(2);
  items.append(3);
  assert.deepEqual(items.toList(), [2, 3]);
  assert.deepEqual(items.toReversed(), [3, 2]);
});
