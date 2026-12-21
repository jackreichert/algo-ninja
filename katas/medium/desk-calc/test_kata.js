import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { deskCalc } = await loadKata(kataDir);

test("examples_1", () => {
  assert.equal(deskCalc("3+2*2"), 7);
});

test("examples_2", () => {
  assert.equal(deskCalc(" 3/2 "), 1);
});

test("examples_3", () => {
  assert.equal(deskCalc("3+5 / 2"), 5);
});

test("examples_4", () => {
  assert.equal(deskCalc("1-5/2"), -1);
});

test("edges_1", () => {
  assert.equal(deskCalc("42"), 42);
});

test("edges_2", () => {
  assert.equal(deskCalc("14-3/2"), 13);
});

test("edges_3", () => {
  assert.equal(deskCalc("2*3*4"), 24);
});

test("edges_4", () => {
  assert.equal(deskCalc("6/2/2"), 1);
});

test("edges_5", () => {
  assert.equal(deskCalc("0"), 0);
});
