import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const kata = await loadKata(kataDir);
const { Relay, reverseRelay } = kata;

void readFileSync;

function values(head) {
  const found = [];
  const seen = new Set();
  while (head !== null) {
    assert.equal(seen.has(head), false);
    seen.add(head);
    found.push(head.value);
    head = head.next;
    if (found.length > 20) {
      assert.fail("chain did not end");
    }
  }
  return found;
}

test("examples", () => {
  const head = new Relay(1, new Relay(2, new Relay(3)));
  assert.deepEqual(values(reverseRelay(head)), [3, 2, 1]);
  assert.equal(reverseRelay(null), null);
  const single = new Relay(1);
  assert.equal(reverseRelay(single), single);
  assert.deepEqual(values(single), [1]);
});

test("longer chain is the same nodes", () => {
  const first = new Relay(4, new Relay(5, new Relay(6, new Relay(7))));
  const nodes = [];
  let cursor = first;
  while (cursor !== null) {
    nodes.push(cursor);
    cursor = cursor.next;
  }
  const reversedHead = reverseRelay(first);
  assert.equal(reversedHead, nodes[nodes.length - 1]);
  assert.deepEqual(values(reversedHead), [7, 6, 5, 4]);
});

test("reverse twice restores identity", () => {
  const tail = new Relay(7);
  const head = new Relay(7, tail);
  assert.equal(reverseRelay(reverseRelay(head)), head);
  assert.equal(head.next, tail);
  assert.equal(tail.next, null);
});
