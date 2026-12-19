import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { MinHeap } = await loadKata(kataDir);

test("is hand written", () => {
  if (process.env.DOJO_REFERENCE === "1") {
    return;
  }
  const source = readFileSync(path.join(kataDir, "solution.js"), "utf8");
  for (const banned of ['.sort(', '.toSorted(']) {
    assert.equal(source.includes(banned), false, 'Write the heap. The tests reject sorting.');
  }
});

test("example", () => {
  const heap = new MinHeap();
  heap.push(5);
  heap.push(1);
  heap.push(4);
  assert.equal(heap.peek(), 1);
  assert.equal(heap.size(), 3);
  assert.equal(heap.pop(), 1);
  assert.equal(heap.pop(), 4);
  assert.equal(heap.pop(), 5);
  assert.equal(heap.size(), 0);
});

test("empty and one value", () => {
  const heap = new MinHeap();
  assert.equal(heap.size(), 0);
  assert.throws(() => heap.pop(), Error);
  assert.throws(() => heap.peek(), Error);
  heap.push(4);
  assert.equal(heap.peek(), 4);
  assert.equal(heap.pop(), 4);
  assert.throws(() => heap.pop(), Error);
});

test("pop order", () => {
  const values = [5, 1, 4, 2, 8, 0, 3, 1, 9, 7];
  const heap = new MinHeap();
  for (const value of values) {
    heap.push(value);
  }
  assert.equal(heap.peek(), 0);
  assert.deepEqual(values.map(() => heap.pop()), values.slice().sort((left, right) => left - right));

  heap.push(3);
  heap.push(2);
  heap.push(1);
  assert.equal(heap.pop(), 1);
  heap.push(0);
  assert.deepEqual([heap.pop(), heap.pop(), heap.pop()], [0, 2, 3]);
});

test("push after partial drain", () => {
  const heap = new MinHeap();
  heap.push(3);
  heap.push(1);
  assert.deepEqual(heap.pop(), 1);
  heap.push(-2);
  heap.push(-2);
  assert.deepEqual(heap.pop(), -2);
  assert.deepEqual(heap.peek(), -2);
  assert.deepEqual(heap.size(), 2);
  assert.deepEqual(heap.pop(), -2);
  assert.deepEqual(heap.pop(), 3);
});
