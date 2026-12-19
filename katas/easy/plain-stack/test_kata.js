import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { PlainStack } = await loadKata(kataDir);

test("is hand written", () => {
  if (process.env.DOJO_REFERENCE === "1") {
    return;
  }
  const source = readFileSync(path.join(kataDir, "solution.js"), "utf8");
  for (const banned of ["deque", "LifoQueue"]) {
    assert.equal(source.includes(banned), false, "Write the stack. The tests reject deque and LifoQueue.");
  }
});

test("example", () => {
  const stack = new PlainStack();
  stack.push(1);
  stack.push(2);
  assert.equal(stack.top(), 2);
  assert.equal(stack.size(), 2);
  assert.equal(stack.isEmpty(), false);
  assert.equal(stack.pop(), 2);
  assert.equal(stack.top(), 1);
  assert.equal(stack.pop(), 1);
  assert.equal(stack.isEmpty(), true);
  assert.equal(stack.size(), 0);
});

test("top leaves the value", () => {
  const stack = new PlainStack();
  stack.push(7);
  assert.equal(stack.top(), 7);
  assert.equal(stack.top(), 7);
  assert.equal(stack.size(), 1);
  assert.equal(stack.pop(), 7);
});

test("lifo with three values", () => {
  const stack = new PlainStack();
  stack.push(1);
  stack.push(2);
  stack.push(3);
  assert.equal(stack.pop(), 3);
  assert.equal(stack.pop(), 2);
  assert.equal(stack.pop(), 1);
  assert.equal(stack.isEmpty(), true);
});

test("empty raises and push after draining", () => {
  const stack = new PlainStack();
  assert.equal(stack.isEmpty(), true);
  assert.throws(() => stack.pop(), Error);
  assert.throws(() => stack.top(), Error);
  stack.push(4);
  stack.pop();
  stack.push(5);
  stack.push(6);
  assert.equal(stack.pop(), 6);
  assert.equal(stack.size(), 1);
  assert.equal(stack.top(), 5);
});
