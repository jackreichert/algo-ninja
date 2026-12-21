import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const kata = await loadKata(kataDir);
const { sampleKata } = kata;

test("two values", () => {
  assert.equal(sampleKata([1, 2]), 3);
});

test("empty", () => {
  assert.equal(sampleKata([]), 0);
});

test("edges", () => {
  assert.equal(sampleKata([-1, 1]), 0);
});
