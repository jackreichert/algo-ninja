import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { rockCrash } = await loadKata(kataDir);

test("examples", () => {
  assert.deepEqual(rockCrash([5, 10, -5]), [5, 10]);
  assert.deepEqual(rockCrash([8, -8]), []);
  assert.deepEqual(rockCrash([10, 2, -5]), [10]);
  assert.deepEqual(rockCrash([-2, -1, 1, 2]), [-2, -1, 1, 2]);
});

test("edges", () => {
  assert.deepEqual(rockCrash([-5, 5]), [-5, 5]);
  assert.deepEqual(rockCrash([5, -6, 3]), [-6, 3]);
  const rocks = [5, 10, -5];
  assert.deepEqual(rockCrash(rocks), [5, 10]);
  assert.deepEqual(rocks, [5, 10, -5]);
});
