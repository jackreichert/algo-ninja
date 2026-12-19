import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { RingQueue } = await loadKata(kataDir);

test("is hand written", () => {
  if (process.env.DOJO_REFERENCE === "1") {
    return;
  }
  const source = readFileSync(path.join(kataDir, "solution.js"), "utf8");
  for (const banned of ['deque']) {
    assert.equal(source.includes(banned), false, 'Write the ring. The tests reject deque.');
  }
});

test("uses the structure", () => {
  if (process.env.DOJO_REFERENCE === "1") {
    return;
  }
  const source = readFileSync(path.join(kataDir, "solution.js"), "utf8");
  for (const needle of ['%']) {
    assert.equal(source.includes(needle), true, 'Wrap the indexes with the capacity.');
  }
});

test("example", () => {
  const queue = new RingQueue(3);
  assert.equal(queue.enqueue(1), true);
  assert.equal(queue.enqueue(2), true);
  assert.equal(queue.enqueue(3), true);
  assert.equal(queue.isFull(), true);
  assert.equal(queue.enqueue(4), false);
  assert.equal(queue.dequeue(), 1);
  assert.equal(queue.enqueue(4), true);
  assert.equal(queue.front(), 2);
  assert.equal(queue.size(), 3);
  assert.equal(queue.dequeue(), 2);
  assert.equal(queue.dequeue(), 3);
  assert.equal(queue.dequeue(), 4);
  assert.equal(queue.isEmpty(), true);
});

test("wraps after draining", () => {
  const queue = new RingQueue(1);
  assert.equal(queue.enqueue(8), true);
  assert.equal(queue.isFull(), true);
  assert.equal(queue.enqueue(9), false);
  assert.equal(queue.front(), 8);
  assert.equal(queue.dequeue(), 8);
  assert.equal(queue.isEmpty(), true);
  assert.throws(() => queue.front(), Error);
  assert.throws(() => queue.dequeue(), Error);
  assert.equal(queue.enqueue(9), true);
  assert.equal(queue.front(), 9);
  assert.equal(queue.size(), 1);
});

test("bad capacity and empty", () => {
  assert.throws(() => new RingQueue(0), Error);
  assert.throws(() => new RingQueue(-2), Error);
  const queue = new RingQueue(2);
  assert.equal(queue.isEmpty(), true);
  assert.throws(() => queue.dequeue(), Error);
});

test("full single slot preserves front", () => {
  const queue = new RingQueue(1);
  assert.deepEqual(queue.enqueue(0), true);
  assert.deepEqual(queue.enqueue(1), false);
  assert.deepEqual(queue.front(), 0);
  assert.deepEqual(queue.dequeue(), 0);
  assert.deepEqual(queue.enqueue(2), true);
  assert.deepEqual(queue.front(), 2);
});
