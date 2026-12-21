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

test("test_panama", () => {
  assert.equal(phrasePalindrome("A man, a plan, a canal: Panama"), true);
});

test("test_race_a_car", () => {
  assert.equal(phrasePalindrome("race a car"), false);
});

test("test_empty", () => {
  assert.equal(phrasePalindrome(""), true);
});

test("test_zero_letter", () => {
  assert.equal(phrasePalindrome("0P"), false);
});

test("test_single_letter", () => {
  assert.equal(phrasePalindrome("a"), true);
});

test("test_mixed_case", () => {
  assert.equal(phrasePalindrome("Aa"), true);
});

test("test_different_letters", () => {
  assert.equal(phrasePalindrome("ab"), false);
});

test("test_punctuation_only", () => {
  assert.equal(phrasePalindrome(".,"), true);
});

test("test_middle_digit", () => {
  assert.equal(phrasePalindrome("A b1b a"), true);
});

test("test_digits_across_punctuation", () => {
  assert.deepEqual(phrasePalindrome("1-a-2"), false);
});
