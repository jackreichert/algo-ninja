import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { pathCount } = await loadKata(kataDir);

test("examples_1", () => {
  assert.equal(pathCount(3, 7), 28);
});

test("examples_2", () => {
  assert.equal(pathCount(3, 2), 3);
});

test("examples_3", () => {
  assert.equal(pathCount(1, 1), 1);
});

test("edges_1", () => {
  assert.equal(pathCount(1, 5), 1);
});

test("edges_2", () => {
  assert.equal(pathCount(5, 1), 1);
});

test("edges_3", () => {
  assert.equal(pathCount(2, 2), 2);
});
