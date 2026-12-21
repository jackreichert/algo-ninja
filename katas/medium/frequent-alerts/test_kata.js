import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const kata = await loadKata(kataDir);
const { frequentAlerts } = kata;

test("test_examples_1", () => {
  assert.deepEqual(frequentAlerts(["a", "b", "a", "c", "b", "a"], 2), ["a", "b"]);
});

test("test_examples_2", () => {
  assert.deepEqual(frequentAlerts(["b", "a"], 2), ["a", "b"]);
});

test("test_examples_3", () => {
  assert.deepEqual(frequentAlerts(["a", "a", "b", "b", "c"], 1), ["a"]);
});

test("test_examples_4", () => {
  assert.deepEqual(frequentAlerts(["a"], 0), []);
});

test("test_examples_5", () => {
  assert.deepEqual(frequentAlerts([], 3), []);
});

test("test_ties_and_extra_k_1", () => {
  assert.deepEqual(frequentAlerts(["c", "b", "a"], 3), ["a", "b", "c"]);
});

test("test_ties_and_extra_k_2", () => {
  assert.deepEqual(frequentAlerts(["bb", "a", "bb", "a", "ccc"], 2), ["a", "bb"]);
});

test("test_ties_and_extra_k_3", () => {
  assert.deepEqual(frequentAlerts(["a", "a"], 5), ["a"]);
});

test("test_ties_and_extra_k_4", () => {
  assert.deepEqual(frequentAlerts(["B", "b", "b"], 2), ["b", "B"]);
});

test("test_negative_k", () => {
  assert.throws(() => frequentAlerts(["a"], -1), Error);
});

test("tie at cutoff with prefix names", () => {
  assert.deepEqual(frequentAlerts(["app", "api", "ap", "app"], 2), ["app", "ap"]);
});

test("unicode tie break", () => {
  assert.deepEqual(frequentAlerts(["😀", "Ａ"], 1), ["Ａ"]);
});
