import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { nestedCalc } = await loadKata(kataDir);

test("examples_1", () => {
  assert.equal(nestedCalc("(1+(4+5+2)-3)+(6+8)"), 23);
});

test("examples_2", () => {
  assert.equal(nestedCalc("1-(2-3)"), 2);
});

test("examples_3", () => {
  assert.equal(nestedCalc("0"), 0);
});

test("examples_4", () => {
  assert.equal(nestedCalc("-(2+3)"), -5);
});

test("edges_1", () => {
  assert.equal(nestedCalc("2-1+1"), 2);
});

test("edges_2", () => {
  assert.equal(nestedCalc("1-(-2)"), 3);
});

test("edges_3", () => {
  assert.equal(nestedCalc(" (1 + 2) "), 3);
});
