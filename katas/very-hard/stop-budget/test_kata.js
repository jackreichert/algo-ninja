import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { stopBudget } = await loadKata(kataDir);

test("examples", () => {
  const flights = [[0, 1, 100], [1, 2, 100], [2, 0, 100], [1, 3, 600], [2, 3, 200]];
  assert.equal(stopBudget(4, flights, 0, 3, 1), 700);
  assert.equal(stopBudget(4, flights, 0, 3, 0), null);
});

test("examples_1", () => {
  assert.equal(stopBudget(1, [], 0, 0, 0), 0);
});

test("two_stops", () => {
  const flights = [[0, 1, 100], [1, 2, 100], [2, 0, 100], [1, 3, 600], [2, 3, 200]];
  assert.equal(stopBudget(4, flights, 0, 3, 2), 400);
});

test("a_large_price_is_reachable", () => {
  const flights = [[0, 1, 10 ** 18]];
  assert.equal(stopBudget(2, flights, 0, 1, 0), 10 ** 18);
  assert.deepEqual(flights, [[0, 1, 10 ** 18]]);
});

test("test_public_example_1", () => {
  assert.deepEqual(stopBudget(4, [[0, 1, 100], [1, 2, 100], [2, 0, 100], [1, 3, 600], [2, 3, 200]], 0, 3, 1), 700);
});

test("test_public_example_2", () => {
  assert.deepEqual(stopBudget(4, [[0, 1, 100], [1, 2, 100], [2, 0, 100], [1, 3, 600], [2, 3, 200]], 0, 3, 0), null);
});
