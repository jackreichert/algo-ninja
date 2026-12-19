import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const kata = await loadKata(kataDir);
const { Relay, hasCycle } = kata;

function chain(...values) {
  let head = null;
  for (let index = values.length - 1; index >= 0; index -= 1) {
    head = new Relay(values[index], head);
  }
  return head;
}

test("test_no_cycle", () => {
  assert.equal(hasCycle(null), false);
  assert.equal(hasCycle(new Relay(1)), false);
  assert.equal(hasCycle(chain(1, 2, 3)), false);
});

test("test_cycles", () => {
  const alone = new Relay(1);
  alone.next = alone;
  assert.equal(hasCycle(alone), true);

  const first = new Relay(1, new Relay(2));
  assert.notEqual(first.next, null);
  first.next.next = first;
  assert.equal(hasCycle(first), true);

  const head = chain(1, 2, 3, 4);
  assert.notEqual(head, null);
  assert.notEqual(head.next, null);
  let tail = head;
  while (tail.next !== null) {
    tail = tail.next;
  }
  tail.next = head.next;
  assert.equal(hasCycle(head), true);
});

test("test_repeated_values_are_not_a_cycle", () => {
  assert.equal(hasCycle(chain(1, 1, 1)), false);
});

test("cycle check preserves links", () => {
  const first = new Relay(5);
  const second = new Relay(5, first);
  first.next = second;
  assert.equal(hasCycle(first), true);
  assert.equal(first.next, second);
  assert.equal(second.next, first);
});
