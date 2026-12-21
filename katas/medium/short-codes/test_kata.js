import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const kata = await loadKata(kataDir);

const { shortCodes } = kata;

test("examples_1", () => {
  assert.equal(shortCodes([["a", 5], ["b", 2], ["c", 1]]), 11);
});

test("examples_2", () => {
  assert.equal(shortCodes([["a", 4]]), 0);
});

test("examples_3", () => {
  assert.equal(shortCodes([["a", 1], ["b", 1]]), 2);
});

test("ties_1", () => {
  assert.equal(shortCodes([["a", 1], ["b", 1], ["c", 1], ["d", 1]]), 8);
});

test("ties_2", () => {
  assert.equal(shortCodes([["a", 3], ["b", 3], ["c", 3], ["d", 3]]), 24);
});

test("bad symbols", () => {
  assert.throws(() => shortCodes([]), Error);
  assert.throws(() => shortCodes([["a", 0]]), Error);
  assert.throws(() => shortCodes([["a", 1], ["a", 2]]), Error);
});
