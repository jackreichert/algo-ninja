import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const kata = await loadKata(kataDir);
const { MinStack } = kata;

test("example", () => {
  const stack = new MinStack();
  stack.push(3);
  stack.push(5);
  assert.equal(stack.minimum(), 3);
  assert.equal(stack.top(), 5);
  stack.push(2);
  assert.equal(stack.minimum(), 2);
  assert.equal(stack.pop(), 2);
  assert.equal(stack.minimum(), 3);
  assert.equal(stack.top(), 5);
});

test("empty and tied minimum", () => {
  const stack = new MinStack();
  assert.throws(() => stack.pop(), Error);
  assert.throws(() => stack.top(), Error);
  assert.throws(() => stack.minimum(), Error);
  stack.push(2);
  stack.push(2);
  assert.equal(stack.minimum(), 2);
  assert.equal(stack.pop(), 2);
  assert.equal(stack.minimum(), 2);
  assert.equal(stack.pop(), 2);
  assert.throws(() => stack.minimum(), Error);
});

test("minimum hides under larger values", () => {
  const stack = new MinStack();
  stack.push(4);
  stack.push(1);
  stack.push(3);
  stack.push(1);
  assert.equal(stack.minimum(), 1);
  assert.equal(stack.pop(), 1);
  assert.equal(stack.minimum(), 1);
  assert.equal(stack.pop(), 3);
  assert.equal(stack.minimum(), 1);
  assert.equal(stack.pop(), 1);
  assert.equal(stack.minimum(), 4);
});

void readFileSync;

test("reuse after draining", () => {
  const stack = new MinStack();
  stack.push(-5);
  assert.deepEqual(stack.pop(), -5);
  stack.push(9);
  assert.deepEqual(stack.minimum(), 9);
});
