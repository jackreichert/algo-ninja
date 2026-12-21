import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const kata = await loadKata(kataDir);

const { pipeFlow } = kata;

test("examples_1", () => {
  assert.equal(pipeFlow(4, [[0, 1, 5], [0, 2, 3], [1, 3, 4], [2, 3, 2]], 0, 3), 6);
});

test("examples_2", () => {
  assert.equal(pipeFlow(2, [[0, 1, 2]], 0, 1), 2);
});

test("examples_3", () => {
  assert.equal(pipeFlow(3, [], 1, 1), 0);
});

test("give back and parallel", () => {
  const pipes = [[0, 1, 2], [0, 4, 3], [1, 2, 4], [1, 3, 3], [2, 5, 2], [3, 5, 4], [4, 2, 5]];
  assert.equal(pipeFlow(6, pipes, 0, 5), 4);
  assert.deepEqual(pipes[0], [0, 1, 2]);
});

test("give back and parallel_1", () => {
  assert.equal(pipeFlow(2, [[0, 1, 2], [0, 1, 3]], 0, 1), 5);
});

test("give back and parallel_2", () => {
  assert.equal(pipeFlow(2, [], 0, 1), 0);
});

test("bad pipes", () => {
  assert.throws(() => pipeFlow(2, [[0, 1, -1]], 0, 1), Error);
  assert.throws(() => pipeFlow(0, [], 0, 0), Error);
});

test("test_public_example_6", () => {
  assert.deepEqual(pipeFlow(6, [[0, 1, 2], [0, 4, 3], [1, 2, 4], [1, 3, 3], [2, 5, 2], [3, 5, 4], [4, 2, 5]], 0, 5), 4);
});
