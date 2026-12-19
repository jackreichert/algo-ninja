import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { Node, leafTotals } = await loadKata(kataDir);

test("examples", () => {
  assert.deepEqual(leafTotals(null), []);
  assert.deepEqual(leafTotals(new Node(4)), [4]);
  const root = new Node(1, new Node(2, new Node(4), new Node(5)), new Node(3));
  assert.deepEqual(leafTotals(root), [7, 8, 4]);
  assert.equal(root.right.value, 3);
});

test("shapes", () => {
  assert.deepEqual(leafTotals(new Node(1, null, new Node(2, null, new Node(-3)))), [0]);
  assert.deepEqual(leafTotals(new Node(1, new Node(2, new Node(3)), null)), [6]);
  assert.deepEqual(leafTotals(new Node(-1, new Node(-2), new Node(5))), [-3, 4]);
});

test("different paths with equal totals", () => {
  const root = new Node(4, new Node(-1), new Node(2, null, new Node(-3)));
  assert.deepEqual(leafTotals(root), [3, 3]);
  assert.deepEqual(leafTotals(root), [3, 3]);
});
