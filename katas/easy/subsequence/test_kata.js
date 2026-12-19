import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const kata = await loadKata(kataDir);
const { containsSubsequence } = kata;

test("test_examples", () => {
  assert.equal(
    containsSubsequence([5, 1, 22, 25, 6, -1, 8, 10], [1, 6, -1, 10]),
    true,
  );
  assert.equal(
    containsSubsequence([5, 1, 22, 25, 6, -1, 8, 10], [1, 6, 10, -1]),
    false,
  );
  assert.equal(containsSubsequence([1, 2, 3], []), true);
  assert.equal(containsSubsequence([], [1]), false);
});

test("test_skips_and_duplicates", () => {
  assert.equal(containsSubsequence([1, 1, 1, 1], [1, 1]), true);
  assert.equal(containsSubsequence([1, 2, 3, 4], [1, 2, 3, 4]), true);
  assert.equal(containsSubsequence([1, 2, 3, 4], [4, 3]), false);
  assert.equal(containsSubsequence([], []), true);
  assert.equal(containsSubsequence([8], [8, 8]), false);
});

test("cannot reuse a match", () => {
  assert.deepEqual(containsSubsequence([1, 2, 1], [1, 1, 1]), false);
});
