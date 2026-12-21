import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { fairShares } = await loadKata(kataDir);

test("examples", () => {
  assert.equal(fairShares([1, 0, 2]), 5);
  assert.equal(fairShares([1, 2, 2]), 4);
  assert.equal(fairShares([3, 2, 1]), 6);
  assert.equal(fairShares([]), 0);
});

test("edges", () => {
  assert.equal(fairShares([5]), 1);
  assert.equal(fairShares([1, 3, 2]), 4);
  const ratings = [1, 2, 2];
  assert.equal(fairShares(ratings), 4);
  assert.deepEqual(ratings, [1, 2, 2]);
});
