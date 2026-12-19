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

test("examples", () => {
  assert.equal(bracketsMatch("([]){}"), true);
  assert.equal(bracketsMatch("([)]"), false);
  assert.equal(bracketsMatch("("), false);
  assert.equal(bracketsMatch(""), true);
  assert.equal(bracketsMatch("a"), false);
});

test("nesting and order", () => {
  assert.equal(bracketsMatch("{[()]}"), true);
  assert.equal(bracketsMatch("}"), false);
  assert.equal(bracketsMatch("()[]"), true);
  assert.equal(bracketsMatch("([{}])"), true);
  assert.equal(bracketsMatch("((())"), false);
  assert.equal(bracketsMatch("())"), false);
  assert.equal(bracketsMatch("(]"), false);
});

test("whitespace inside balanced brackets", () => {
  assert.deepEqual(bracketsMatch("[ ]"), false);
});
