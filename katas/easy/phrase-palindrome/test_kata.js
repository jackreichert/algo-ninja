import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const kata = await loadKata(kataDir);
const { phrasePalindrome } = kata;

void readFileSync;

test("test_examples", () => {
  assert.equal(phrasePalindrome("A man, a plan, a canal: Panama"), true);
  assert.equal(phrasePalindrome("race a car"), false);
  assert.equal(phrasePalindrome(""), true);
  assert.equal(phrasePalindrome("0P"), false);
});

test("test_edges", () => {
  assert.equal(phrasePalindrome("a"), true);
  assert.equal(phrasePalindrome("Aa"), true);
  assert.equal(phrasePalindrome("ab"), false);
  assert.equal(phrasePalindrome(".,"), true);
  assert.equal(phrasePalindrome("A b1b a"), true);
});

test("digits matter across punctuation", () => {
  assert.deepEqual(phrasePalindrome("1-a-2"), false);
});
