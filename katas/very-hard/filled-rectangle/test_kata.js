import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { filledRectangle } = await loadKata(kataDir);

test("examples", () => {
  const grid = [
    ["1", "0", "1", "0", "0"],
    ["1", "0", "1", "1", "1"],
    ["1", "1", "1", "1", "1"],
    ["1", "0", "0", "1", "0"],
  ];
  assert.equal(filledRectangle(grid), 6);
  assert.equal(filledRectangle([["0"]]), 0);
  assert.equal(filledRectangle([["1", "1"], ["1", "1"]]), 4);
  assert.deepEqual(grid[2], ["1", "1", "1", "1", "1"]);
});

test("edges", () => {
  assert.equal(filledRectangle([]), 0);
  assert.equal(filledRectangle([["1", "0"], ["1", "0"]]), 2);
  assert.equal(filledRectangle([["1", "1", "1"]]), 3);
});
