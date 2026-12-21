import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { ringStretch } = await loadKata(kataDir);

test("examples", () => {
  assert.equal(ringStretch([5, -3, 5]), 10);
  assert.equal(ringStretch([-2, -3, -1]), -1);
  assert.equal(ringStretch([1]), 1);
});

test("wrap_or_whole", () => {
  assert.equal(ringStretch([1, 2, 3]), 6);
  assert.equal(ringStretch([8, -1, 8]), 16);
  const values = [-10, 3, 1, -10];
  assert.equal(ringStretch(values), 4);
  assert.deepEqual(values, [-10, 3, 1, -10]);
});
