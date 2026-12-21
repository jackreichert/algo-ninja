import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { pathCount } = await loadKata(kataDir);

test("examples", () => {
  assert.equal(pathCount(3, 7), 28);
  assert.equal(pathCount(3, 2), 3);
  assert.equal(pathCount(1, 1), 1);
});

test("edges", () => {
  assert.equal(pathCount(1, 5), 1);
  assert.equal(pathCount(5, 1), 1);
  assert.equal(pathCount(2, 2), 2);
});
