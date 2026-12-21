import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { commonThread } = await loadKata(kataDir);

function slow(left, right) {
  if (left === "" || right === "") {
    return 0;
  }
  if (left[0] === right[0]) {
    return 1 + slow(left.slice(1), right.slice(1));
  }
  return Math.max(slow(left.slice(1), right), slow(left, right.slice(1)));
}

test("examples_1", () => {
  assert.equal(commonThread("ace", "abcde"), 3);
});

test("examples_2", () => {
  assert.equal(commonThread("axbycz", "abc"), 3);
});

test("examples_3", () => {
  assert.equal(commonThread("abc", "def"), 0);
});

test("examples_4", () => {
  assert.equal(commonThread("abc", "abc"), 3);
});

test("examples_5", () => {
  assert.equal(commonThread("", "abc"), 0);
});

test("examples_6", () => {
  assert.equal(commonThread("abc", ""), 0);
});

test("examples_7", () => {
  assert.equal(commonThread("A", "a"), 0);
});

test("examples_8", () => {
  assert.equal(commonThread("abc", "cba"), 1);
});

test("examples_9", () => {
  assert.equal(commonThread("ac", "abc"), 2);
});

test("matches the slow walk on short labels", () => {
  const pairs = [["ace", "abcde"], ["ab", "ba"], ["xyz", "axbycz"], ["", "z"], ["aa", "a"]];
  for (const pair of pairs) {
    assert.equal(commonThread(pair[0], pair[1]), slow(pair[0], pair[1]));
  }
});

test("skip in both labels and count code points", () => {
  assert.deepEqual(commonThread("a😀xb", "y😀b"), 2);
});

test("test_public_example_1", () => {
  assert.deepEqual(commonThread("axb", "ayb"), 2);
});
