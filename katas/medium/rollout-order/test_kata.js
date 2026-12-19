import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const kata = await loadKata(kataDir);
const { rolloutOrder } = kata;

test("test_examples", () => {
  assert.deepEqual(
    rolloutOrder(["web", "api", "db"], [["db", "api"], ["db", "web"]]),
    ["db", "api", "web"],
  );
  assert.deepEqual(rolloutOrder(["b", "a"], []), ["a", "b"]);
  assert.equal(rolloutOrder(["a", "b"], [["a", "b"], ["b", "a"]]), null);
  assert.equal(rolloutOrder(["a"], [["a", "a"]]), null);
  assert.deepEqual(rolloutOrder([], []), []);
});

test("test_tie_break_and_duplicate_edges", () => {
  assert.deepEqual(rolloutOrder(["c", "b", "a"], [["a", "c"]]), ["a", "b", "c"]);
  assert.deepEqual(rolloutOrder(["a", "b"], [["a", "b"], ["a", "b"]]), ["a", "b"]);
  assert.deepEqual(
    rolloutOrder(["a", "b", "c"], [["a", "b"], ["b", "c"]]),
    ["a", "b", "c"],
  );
});

test("test_rejects_bad_graphs", () => {
  assert.equal(rolloutOrder(["a", "a"], []), null);
  assert.equal(rolloutOrder(["a"], [["a", "b"]]), null);
  assert.equal(
    rolloutOrder(["a", "b", "c"], [["a", "b"], ["b", "c"], ["c", "a"]]),
    null,
  );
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
