import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { meetingFree } = await loadKata(kataDir);

test("examples_1", () => {
  assert.equal(meetingFree([[0, 30], [5, 10], [15, 20]]), false);
});

test("examples_2", () => {
  assert.equal(meetingFree([[7, 10], [2, 4]]), true);
});

test("examples_3", () => {
  assert.equal(meetingFree([]), true);
});

test("shared_endpoint_conflicts", () => {
  const intervals = [[1, 2], [2, 3]];
  assert.equal(meetingFree(intervals), false);
  assert.deepEqual(intervals, [[1, 2], [2, 3]]);
});

test("shared_endpoint_conflicts_1", () => {
  assert.equal(meetingFree([[1, 2], [3, 4]]), true);
});

test("unsorted_free_day_stays", () => {
  const intervals = [[7, 10], [2, 4]];
  assert.equal(meetingFree(intervals), true);
  assert.deepEqual(intervals, [[7, 10], [2, 4]]);
});
