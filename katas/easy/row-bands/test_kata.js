import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { Node, rowBands } = await loadKata(kataDir);

test("examples", () => {
  assert.deepEqual(rowBands(null), []);
  assert.deepEqual(rowBands(new Node(7)), [[7]]);
  const root = new Node(1, new Node(2, new Node(4), new Node(5)), new Node(3));
  assert.deepEqual(rowBands(root), [[1], [2, 3], [4, 5]]);
  assert.equal(root.left.left.value, 4);
});

test("shapes", () => {
  assert.deepEqual(rowBands(new Node(1, null, new Node(2, null, new Node(3)))), [[1], [2], [3]]);
  assert.deepEqual(rowBands(new Node(1, new Node(2, new Node(3)), null)), [[1], [2], [3]]);
  const root = new Node(1, new Node(2), new Node(3, null, new Node(4)));
  assert.deepEqual(rowBands(root), [[1], [2, 3], [4]]);
});

test("sparse cousins stay in parent order", () => {
  const root = new Node(0, new Node(1, null, new Node(4)), new Node(2, new Node(3)));
  assert.deepEqual(rowBands(root), [[0], [1, 2], [4, 3]]);
});
