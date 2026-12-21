import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { calendarBook } = await loadKata(kataDir);

test("examples_1", () => {
  assert.deepEqual(calendarBook([[10, 20], [15, 25], [20, 30]]), [true, false, false]);
});

test("examples_2", () => {
  assert.deepEqual(calendarBook([[1, 2], [3, 4]]), [true, true]);
});

test("earlier_slot_still_blocks", () => {
  const slots = [[1, 5], [10, 15], [2, 3]];
  assert.deepEqual(calendarBook(slots), [true, true, false]);
  assert.deepEqual(slots, [[1, 5], [10, 15], [2, 3]]);
});

test("earlier_slot_still_blocks_1", () => {
  assert.deepEqual(calendarBook([]), []);
});

test("earlier_slot_still_blocks_2", () => {
  assert.deepEqual(calendarBook([[10, 20], [15, 25], [21, 25]]), [true, false, true]);
});
