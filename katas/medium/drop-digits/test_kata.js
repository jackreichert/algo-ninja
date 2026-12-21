import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { dropDigits } = await loadKata(kataDir);

test("examples_1", () => {
  assert.equal(dropDigits("1432219", 3), "1219");
});

test("examples_2", () => {
  assert.equal(dropDigits("10200", 1), "200");
});

test("examples_3", () => {
  assert.equal(dropDigits("10", 2), "0");
});

test("examples_4", () => {
  assert.equal(dropDigits("112", 1), "11");
});

test("edges_1", () => {
  assert.equal(dropDigits("9", 0), "9");
});

test("edges_2", () => {
  assert.equal(dropDigits("100", 1), "0");
});

test("edges_3", () => {
  assert.equal(dropDigits("10", 1), "0");
});
