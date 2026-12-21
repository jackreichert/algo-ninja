import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { taskGaps } = await loadKata(kataDir);

test("examples_1", () => {
  assert.equal(taskGaps(["A", "A", "A", "B", "B", "B"], 2), 8);
});

test("examples_2", () => {
  assert.equal(taskGaps(["A", "A", "A", "B", "B", "B"], 0), 6);
});

test("examples_3", () => {
  assert.equal(taskGaps([], 2), 0);
});

test("one_letter_needs_idles", () => {
  const tasks = ["A", "A"];
  assert.equal(taskGaps(tasks, 2), 4);
  assert.deepEqual(tasks, ["A", "A"]);
});

test("one_letter_needs_idles_1", () => {
  assert.equal(taskGaps(["A"], 5), 1);
});
