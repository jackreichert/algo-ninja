import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { sideView } = await loadKata(kataDir);

test("examples_1", () => {
  assert.deepEqual(
    sideView([1, [2, null, [5, null, null]], [3, null, [4, null, null]]]),
    [1, 3, 4],
  );
});

test("examples_2", () => {
  assert.deepEqual(sideView([1, [2, [4, null, null], null], null]), [1, 2, 4]);
});

test("examples_3", () => {
  assert.deepEqual(sideView(null), []);
});

test("left_child_is_last", () => {
  assert.deepEqual(sideView([1, [2, [4, null, null], null], [3, null, null]]), [1, 3, 4]);
});
