import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { squareSums } = await loadKata(kataDir);

test("examples", () => {
  assert.equal(squareSums(12), 3);
  assert.equal(squareSums(13), 2);
  assert.equal(squareSums(0), 0);
});

test("ones_only", () => {
  assert.equal(squareSums(1), 1);
  assert.equal(squareSums(3), 3);
});
