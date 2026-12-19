import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { Node, orderedTree } = await loadKata(kataDir);

test("examples", () => {
  assert.equal(orderedTree(null), true);
  assert.equal(orderedTree(new Node(2)), true);
  const valid = new Node(8, new Node(3, new Node(1), new Node(6, new Node(4), new Node(7))), new Node(10, null, new Node(14)));
  assert.equal(orderedTree(valid), true);
  const invalid = new Node(5, new Node(1), new Node(4, new Node(3), new Node(6)));
  assert.equal(orderedTree(invalid), false);
});

test("bounds", () => {
  assert.equal(orderedTree(new Node(2, new Node(2))), false);
  assert.equal(orderedTree(new Node(2, null, new Node(2))), false);
  assert.equal(orderedTree(new Node(10, new Node(5, null, new Node(10)))), false);
  assert.equal(orderedTree(new Node(10, null, new Node(15, new Node(10)))), false);
  assert.equal(orderedTree(new Node(0, new Node(-2), new Node(2))), true);
  assert.equal(orderedTree(new Node(5, new Node(3, null, new Node(6)))), false);
});

test("right descendant violates root lower bound", () => {
  const root = new Node(10, null, new Node(20, new Node(15, new Node(9))));
  assert.equal(orderedTree(root), false);
});
