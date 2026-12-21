import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const kata = await loadKata(kataDir);
const { fewestCoins } = kata;

void readFileSync;

test("examples_1", () => {
  assert.equal(fewestCoins(11, [1, 5, 6]), 2);
});

test("examples_2", () => {
  assert.equal(fewestCoins(3, [2]), null);
});

test("examples_3", () => {
  assert.equal(fewestCoins(0, [2]), 0);
});

test("examples_4", () => {
  assert.equal(fewestCoins(0, []), 0);
});

test("greedy is not enough_1", () => {
  assert.equal(fewestCoins(6, [1, 3, 4]), 2);
});

test("greedy is not enough_2", () => {
  assert.equal(fewestCoins(30, [25, 10, 1]), 3);
});

test("greedy is not enough_3", () => {
  assert.equal(fewestCoins(7, [1, 3, 4, 5]), 2);
});

test("duplicates and impossible_1", () => {
  assert.equal(fewestCoins(4, [1, 1, 3]), 2);
});

test("duplicates and impossible_2", () => {
  assert.equal(fewestCoins(2, []), null);
});

test("duplicates and impossible_3", () => {
  assert.equal(fewestCoins(1, [2, 5]), null);
});

test("rejects bad input", () => {
  assert.throws(() => fewestCoins(-1, [1]), Error);
  assert.throws(() => fewestCoins(3, [1, 0]), Error);
});

test("reuse beats greedy with duplicate coins", () => {
  assert.deepEqual(fewestCoins(8, [5, 4, 4, 1]), 2);
});

test("same coins different greedy outcomes_1", () => {
  assert.equal(fewestCoins(10, [1, 5, 6]), 2);
});

test("validate coins even for zero amount", () => {
  assert.throws(() => fewestCoins(0, [0]), Error);
});
