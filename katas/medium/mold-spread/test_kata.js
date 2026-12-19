import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const kata = await loadKata(kataDir);

const { moldSpread } = kata;

test("examples", () => {
  assert.equal(moldSpread([[2, 1], [1, 1]]), 2);
  assert.equal(moldSpread([[2, 1, 0], [1, 0, 1]]), -1);
  assert.equal(moldSpread([[0, 2]]), 0);
  assert.equal(moldSpread([]), 0);
});

test("already done and sealed", () => {
  assert.equal(moldSpread([[1]]), -1);
  assert.equal(moldSpread([[2, 0], [0, 1]]), -1);
  const original = [[2, 1]];
  assert.equal(moldSpread(original), 1);
  assert.deepEqual(original, [[2, 1]]);
});

test("bad cell", () => {
  assert.throws(() => moldSpread([[2, 3]]), Error);
  assert.throws(() => moldSpread([[1, 1], [1]]), Error);
});
