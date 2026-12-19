import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const kata = await loadKata(kataDir);

const { Node, bentPath } = kata;

test("examples", () => {
  assert.equal(bentPath(new Node(1, new Node(2), new Node(3))), 6);
  assert.equal(bentPath(new Node(-1, new Node(-2), null)), -1);
  assert.equal(bentPath(null), null);
});

test("drop a negative arm", () => {
  assert.equal(bentPath(new Node(2, new Node(-1), new Node(-1))), 2);
  assert.equal(bentPath(new Node(1, new Node(5), new Node(-4))), 6);
  assert.equal(bentPath(new Node(-8)), -8);
});
