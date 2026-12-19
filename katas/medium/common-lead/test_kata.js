import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const kata = await loadKata(kataDir);
const { Node, commonLead } = kata;

void readFileSync;

function sample() {
  return new Node(
    "a",
    new Node("b", new Node("d"), new Node("e")),
    new Node("c", null, new Node("f")),
  );
}

test("test_examples", () => {
  const root = sample();
  assert.equal(commonLead(root, "d", "e"), "b");
  assert.equal(commonLead(root, "d", "f"), "a");
  assert.equal(commonLead(root, "b", "d"), "b");
  assert.equal(commonLead(root, "d", "d"), "d");
  assert.equal(commonLead(root, "d", "z"), null);
});

test("test_order_and_missing", () => {
  const root = sample();
  assert.equal(commonLead(root, "e", "d"), "b");
  assert.equal(commonLead(root, "f", "c"), "c");
  assert.equal(commonLead(root, "z", "y"), null);
  assert.equal(commonLead(null, "a", "a"), null);
});

test("test_single_node_and_deeper_split", () => {
  assert.equal(commonLead(new Node("a"), "a", "a"), "a");
  const root = new Node("a", new Node("b", new Node("c"), new Node("d")), new Node("e"));
  assert.equal(commonLead(root, "c", "d"), "b");
  assert.equal(commonLead(root, "c", "e"), "a");
});

test("deep chain", () => {
  let root = new Node("9999");
  for (let value = 9998; value >= 0; value -= 1) {
    root = new Node(String(value), null, root);
  }
  assert.equal(commonLead(root, "8000", "9999"), "8000");
});
