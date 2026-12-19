import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { SinglyList } = await loadKata(kataDir);

test("is hand written", () => {
  if (process.env.DOJO_REFERENCE === "1") {
    return;
  }
  const source = readFileSync(path.join(kataDir, "solution.js"), "utf8");
  assert.equal(source.includes("deque"), false, "Write the nodes. The tests reject deque.");
});

test("uses the structure", () => {
  if (process.env.DOJO_REFERENCE === "1") {
    return;
  }
  const source = readFileSync(path.join(kataDir, "solution.js"), "utf8");
  assert.equal(source.includes("next"), true, "Each node needs a next link.");
});

test("example", () => {
  const nodes = new SinglyList();
  nodes.append(1);
  nodes.append(2);
  nodes.prepend(0);
  assert.deepEqual(nodes.toList(), [0, 1, 2]);
  assert.equal(nodes.delete(1), true);
  assert.deepEqual(nodes.toList(), [0, 2]);
  assert.equal(nodes.delete(9), false);
  assert.deepEqual(nodes.toList(), [0, 2]);
});

test("delete ends and duplicates", () => {
  const nodes = new SinglyList();
  nodes.append(1);
  nodes.append(1);
  nodes.append(2);
  assert.equal(nodes.delete(1), true);
  assert.deepEqual(nodes.toList(), [1, 2]);
  assert.equal(nodes.delete(2), true);
  assert.deepEqual(nodes.toList(), [1]);
  nodes.append(3);
  assert.deepEqual(nodes.toList(), [1, 3]);
  assert.equal(nodes.delete(1), true);
  assert.deepEqual(nodes.toList(), [3]);
  assert.equal(nodes.delete(3), true);
  assert.deepEqual(nodes.toList(), []);
  assert.equal(nodes.delete(3), false);
});

test("empty and prepend", () => {
  const nodes = new SinglyList();
  assert.deepEqual(nodes.toList(), []);
  assert.equal(nodes.delete(1), false);
  nodes.prepend(5);
  assert.deepEqual(nodes.toList(), [5]);
  nodes.append(6);
  assert.deepEqual(nodes.toList(), [5, 6]);
});

test("append after deleting the tail", () => {
  const nodes = new SinglyList();
  nodes.append(1);
  nodes.append(2);
  assert.equal(nodes.delete(2), true);
  nodes.append(3);
  assert.deepEqual(nodes.toList(), [1, 3]);
});

test("reuse after removing the only node", () => {
  const nodes = new SinglyList();
  nodes.append(1);
  assert.equal(nodes.delete(1), true);
  nodes.prepend(2);
  nodes.append(3);
  assert.deepEqual(nodes.toList(), [2, 3]);
  assert.equal(nodes.delete(2), true);
  nodes.append(4);
  assert.deepEqual(nodes.toList(), [3, 4]);
});
