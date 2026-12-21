import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { choiceSet } = await loadKata(kataDir);

test("examples", () => {
  assert.deepEqual(choiceSet([1, 2, 2]), [[], [1], [1, 2], [1, 2, 2], [2], [2, 2]]);
  assert.deepEqual(choiceSet([]), [[]]);
});

test("repeated value once", () => {
  assert.deepEqual(choiceSet([2, 2]), [[], [2], [2, 2]]);
  assert.deepEqual(choiceSet([1, 1]), [[], [1], [1, 1]]);
});
