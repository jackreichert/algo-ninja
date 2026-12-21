import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { eggTrials } = await loadKata(kataDir);

test("examples", () => {
  assert.equal(eggTrials(1, 2), 2);
  assert.equal(eggTrials(2, 6), 3);
  assert.equal(eggTrials(3, 14), 4);
});

test("edges", () => {
  assert.equal(eggTrials(1, 1), 1);
  assert.equal(eggTrials(2, 0), 0);
  assert.equal(eggTrials(2, 7), 4);
  assert.equal(eggTrials(1, 5), 5);
});
