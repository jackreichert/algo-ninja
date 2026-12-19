import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const kata = await loadKata(kataDir);
const { Relay, mergeRelays } = kata;

void readFileSync;

function nodes(head) {
  const found = [];
  const seen = new Set();
  while (head !== null) {
    assert.equal(seen.has(head), false);
    seen.add(head);
    found.push(head);
    head = head.next;
    if (found.length > 20) {
      assert.fail("chain did not end");
    }
  }
  return found;
}

function assertSameNodes(actual, expected) {
  assert.equal(actual.length, expected.length);
  for (let index = 0; index < expected.length; index++) {
    assert.equal(actual[index], expected[index]);
  }
}

test("test_examples_keep_the_input_nodes", () => {
  const left = new Relay(1, new Relay(3, new Relay(5)));
  const right = new Relay(2, new Relay(2, new Relay(4)));
  const leftNodes = nodes(left);
  const rightNodes = nodes(right);
  const merged = nodes(mergeRelays(left, right));
  assert.deepEqual(merged.map((node) => node.value), [1, 2, 2, 3, 4, 5]);
  assertSameNodes(merged, [
    leftNodes[0],
    rightNodes[0],
    rightNodes[1],
    leftNodes[1],
    rightNodes[2],
    leftNodes[2],
  ]);
});

test("test_equal_values_take_the_left_node", () => {
  const left = new Relay(1, new Relay(2));
  const right = new Relay(1, new Relay(3));
  const leftTwo = left.next;
  const rightThree = right.next;
  const merged = mergeRelays(left, right);
  assert.equal(merged, left);
  assert.equal(merged.next, right);
  assert.equal(merged.next.next, leftTwo);
  assert.equal(merged.next.next.next, rightThree);
  assert.equal(rightThree.next, null);
});

test("test_empty_sides", () => {
  assert.equal(mergeRelays(null, null), null);
  const only = new Relay(4);
  assert.equal(mergeRelays(only, null), only);
  const other = new Relay(5, new Relay(6));
  assert.equal(mergeRelays(null, other), other);
  assert.deepEqual(nodes(other).map((node) => node.value), [5, 6]);
});

test("all equal nodes keep identity and order", () => {
  const left = new Relay(2, new Relay(2));
  const right = new Relay(2, new Relay(2));
  const expected = [left, left.next, right, right.next];
  let current = mergeRelays(left, right);
  for (const node of expected) {
    assert.equal(current, node);
    current = current.next;
  }
  assert.equal(current, null);
});
