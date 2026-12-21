import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { spiralRead } = await loadKata(kataDir);

test("examples", () => {
  assert.deepEqual(spiralRead([[1, 2, 3], [4, 5, 6], [7, 8, 9]]), [1, 2, 3, 6, 9, 8, 7, 4, 5]);
  assert.deepEqual(spiralRead([[1, 2, 3, 4]]), [1, 2, 3, 4]);
  assert.deepEqual(spiralRead([]), []);
});

test("column and small ring", () => {
  assert.deepEqual(spiralRead([[1], [2], [3]]), [1, 2, 3]);
  assert.deepEqual(spiralRead([[1, 2], [3, 4]]), [1, 2, 4, 3]);
});
