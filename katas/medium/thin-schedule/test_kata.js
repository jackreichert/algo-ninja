import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const kata = await loadKata(kataDir);

const { thinSchedule } = kata;

test("examples", () => {
  assert.equal(thinSchedule([[1, 4], [2, 3], [4, 6]]), 1);
  assert.equal(thinSchedule([[1, 2], [2, 3]]), 1);
  assert.equal(thinSchedule([[1, 2], [3, 4]]), 0);
  assert.equal(thinSchedule([]), 0);
});

test("unsorted and nested", () => {
  assert.equal(thinSchedule([[5, 6], [1, 2], [2, 3]]), 1);
  assert.equal(thinSchedule([[1, 10], [2, 3], [4, 5]]), 1);
});

test("bad block", () => {
  assert.throws(() => thinSchedule([[2, 1]]), Error);
});
