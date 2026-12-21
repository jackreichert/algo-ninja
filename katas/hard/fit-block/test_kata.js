import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { fitBlock } = await loadKata(kataDir);

test("examples", () => {
  const envelopes = [[5, 4], [6, 4], [6, 7], [2, 3]];
  assert.equal(fitBlock(envelopes), 3);
  assert.deepEqual(envelopes, [[5, 4], [6, 4], [6, 7], [2, 3]]);
  assert.equal(fitBlock([[1, 1], [1, 1]]), 1);
  assert.equal(fitBlock([[4, 5], [4, 6], [6, 7]]), 2);
});

test("edges", () => {
  assert.equal(fitBlock([]), 0);
  assert.equal(fitBlock([[1, 1]]), 1);
  assert.equal(fitBlock([[5, 4], [6, 4], [6, 7], [2, 3], [7, 8]]), 4);
});
