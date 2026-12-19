import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const kata = await loadKata(kataDir);
const { Node, closestValue } = kata;

void readFileSync;

function sample() {
  return new Node(10, new Node(4, new Node(2), new Node(6)), new Node(15, null, new Node(22)));
}

test("examples", () => {
  const root = sample();
  assert.equal(closestValue(root, 12), 10);
  assert.equal(closestValue(root, 7), 6);
  assert.equal(closestValue(root, 16), 15);
  assert.equal(closestValue(null, 1), null);
});

test("exact and tie", () => {
  assert.equal(closestValue(sample(), 6), 6);
  assert.equal(closestValue(sample(), 2), 2);
  const tie = new Node(14, new Node(10), null);
  assert.equal(closestValue(tie, 12), 10);
  assert.equal(closestValue(new Node(3), 100), 3);
});

test("prefer smaller ancestor over equally close leaf", () => {
  assert.equal(closestValue(new Node(-8, null, new Node(-2)), -5), -8);
});
