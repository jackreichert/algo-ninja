import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const kata = await loadKata(kataDir);
const { rolloutOrder } = kata;

test("test_examples_1", () => {
  assert.deepEqual(
    rolloutOrder(["web", "api", "db"], [["db", "api"], ["db", "web"]]),
    ["db", "api", "web"],
  );
});

test("test_examples_2", () => {
  assert.deepEqual(rolloutOrder(["b", "a"], []), ["a", "b"]);
});

test("test_examples_3", () => {
  assert.equal(rolloutOrder(["a", "b"], [["a", "b"], ["b", "a"]]), null);
});

test("test_examples_4", () => {
  assert.equal(rolloutOrder(["a"], [["a", "a"]]), null);
});

test("test_examples_5", () => {
  assert.deepEqual(rolloutOrder([], []), []);
});

test("test_tie_break_and_duplicate_edges_1", () => {
  assert.deepEqual(rolloutOrder(["c", "b", "a"], [["a", "c"]]), ["a", "b", "c"]);
});

test("test_tie_break_and_duplicate_edges_2", () => {
  assert.deepEqual(rolloutOrder(["a", "b"], [["a", "b"], ["a", "b"]]), ["a", "b"]);
});

test("test_tie_break_and_duplicate_edges_3", () => {
  assert.deepEqual(
    rolloutOrder(["a", "b", "c"], [["a", "b"], ["b", "c"]]),
    ["a", "b", "c"],
  );
});

test("test_rejects_bad_graphs_1", () => {
  assert.equal(rolloutOrder(["a", "a"], []), null);
});

test("test_rejects_bad_graphs_2", () => {
  assert.equal(rolloutOrder(["a"], [["a", "b"]]), null);
});

test("test_rejects_bad_graphs_3", () => {
  assert.equal(
    rolloutOrder(["a", "b", "c"], [["a", "b"], ["b", "c"], ["c", "a"]]),
    null,
  );
});

test("test_rejects_bad_graphs_4", () => {
  assert.equal(rolloutOrder(["a", "b"], [["b", "missing"]]), null);
});

test("test_independent_chain", () => {
  assert.deepEqual(
    rolloutOrder(["d", "c", "b", "a"], [["a", "c"], ["b", "d"]]),
    ["a", "b", "c", "d"],
  );
});

test("cycle with a blocked successor", () => {
  assert.deepEqual(rolloutOrder(["a", "b", "c", "d"], [["a", "b"], ["b", "a"], ["b", "c"]]), null);
});

test("newly ready name outranks waiting name", () => {
  assert.deepEqual(rolloutOrder(["z", "b", "a"], [["b", "a"]]), ["b", "a", "z"]);
});

test("unicode name order", () => {
  assert.deepEqual(rolloutOrder(["😀", "Ａ"], []), ["Ａ", "😀"]);
});
