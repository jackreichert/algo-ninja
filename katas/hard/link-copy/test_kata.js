import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { linkCopy } = await loadKata(kataDir);

test("examples", () => {
  const nodes = [[7, null], [13, 0], [11, 4], [10, 2], [1, 0]];
  const copied = linkCopy(nodes);
  assert.deepEqual(copied, [[7, null], [13, 0], [11, 4], [10, 2], [1, 0]]);
  assert.notEqual(copied, nodes);
  assert.notEqual(copied[0], nodes[0]);
  nodes[0][0] = 99;
  assert.equal(copied[0][0], 7);
});

test("examples_1", () => {
  assert.deepEqual(linkCopy([]), []);
});

test("self_index", () => {
  const lone = [[4, null]];
  assert.notEqual(linkCopy(lone)[0], lone[0]);
});

test("self_index_1", () => {
  assert.deepEqual(linkCopy([[4, 0]]), [[4, 0]]);
});

test("test_public_example_1", () => {
  assert.deepEqual(linkCopy([[7, null], [13, 0], [11, 4], [10, 2], [1, 0]]), [[7, null], [13, 0], [11, 4], [10, 2], [1, 0]]);
});
