import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const kata = await loadKata(kataDir);

const { lightestSpan } = kata;

test("examples_1", () => {
  assert.equal(lightestSpan(3, [[0, 1, 1], [1, 2, 2], [0, 2, 9]]), 3);
});

test("examples_2", () => {
  assert.equal(lightestSpan(2, []), null);
});

test("examples_3", () => {
  assert.equal(lightestSpan(1, []), 0);
});

test("ties and negative", () => {
  const roads = [[0, 1, 1], [1, 2, 1], [0, 2, 1]];
  assert.equal(lightestSpan(3, roads), 2);
  assert.deepEqual(roads[0], [0, 1, 1]);
});

test("ties and negative_1", () => {
  assert.equal(lightestSpan(2, [[0, 1, -4]]), -4);
});

test("ties and negative_2", () => {
  assert.equal(lightestSpan(3, [[0, 1, 5]]), null);
});

test("bad roads", () => {
  assert.throws(() => lightestSpan(0, []), Error);
  assert.throws(() => lightestSpan(2, [[0, 3, 1]]), Error);
});

test("test_public_example_4", () => {
  assert.deepEqual(lightestSpan(3, [[0, 1, 1], [1, 2, 1], [0, 2, 1]]), 2);
});
