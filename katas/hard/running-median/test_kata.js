import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const kata = await loadKata(kataDir);

const { RunningMedian } = kata;

test("examples", () => {
  const stream = new RunningMedian();
  stream.add(1);
  assert.equal(stream.median(), 1);
  stream.add(2);
  assert.equal(stream.median(), 1.5);
  stream.add(3);
  assert.equal(stream.median(), 2);
});

test("other order and ties", () => {
  const stream = new RunningMedian();
  stream.add(3);
  assert.equal(stream.median(), 3);
  stream.add(1);
  assert.equal(stream.median(), 2);
  stream.add(2);
  assert.equal(stream.median(), 2);
  const tied = new RunningMedian();
  tied.add(5);
  tied.add(5);
  assert.equal(tied.median(), 5);
});

test("empty", () => {
  assert.throws(() => new RunningMedian().median(), Error);
});
