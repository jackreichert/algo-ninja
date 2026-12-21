import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const kata = await loadKata(kataDir);
const { bracketsMatch } = kata;

void readFileSync;

test("examples_1", () => {
  assert.equal(bracketsMatch("([]){}"), true);
});

test("examples_2", () => {
  assert.equal(bracketsMatch("([)]"), false);
});

test("examples_3", () => {
  assert.equal(bracketsMatch("("), false);
});

test("examples_4", () => {
  assert.equal(bracketsMatch(""), true);
});

test("examples_5", () => {
  assert.equal(bracketsMatch("a"), false);
});

test("nesting and order_1", () => {
  assert.equal(bracketsMatch("{[()]}"), true);
});

test("nesting and order_2", () => {
  assert.equal(bracketsMatch("}"), false);
});

test("nesting and order_3", () => {
  assert.equal(bracketsMatch("()[]"), true);
});

test("nesting and order_4", () => {
  assert.equal(bracketsMatch("([{}])"), true);
});

test("nesting and order_5", () => {
  assert.equal(bracketsMatch("((())"), false);
});

test("nesting and order_6", () => {
  assert.equal(bracketsMatch("())"), false);
});

test("nesting and order_7", () => {
  assert.equal(bracketsMatch("(]"), false);
});

test("whitespace inside balanced brackets", () => {
  assert.deepEqual(bracketsMatch("[ ]"), false);
});
