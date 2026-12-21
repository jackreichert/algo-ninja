import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { textJustify } = await loadKata(kataDir);

test("examples", () => {
  const first = textJustify(["This", "is", "an", "example", "of", "text", "justification."], 16);
  assert.deepEqual(first, ["This    is    an", "example  of text", "justification.  "]);
  assert.deepEqual(first.map((line) => line.length), [16, 16, 16]);
  const second = textJustify(["Science", "is", "what", "we", "understand", "well", "enough", "to", "explain", "to", "a", "computer.", "Art", "is", "everything", "else", "we", "do"], 20);
  assert.deepEqual(second, ["Science  is  what we", "understand      well", "enough to explain to", "a  computer.  Art is", "everything  else  we", "do                  "]);
  assert.deepEqual(second.map((line) => line.length), [20, 20, 20, 20, 20, 20]);
});

test("one_word_pads_the_end", () => {
  const words = ["hello"];
  assert.deepEqual(textJustify(words, 10), ["hello     "]);
  assert.deepEqual(words, ["hello"]);
  assert.equal(textJustify(["hello"], 10)[0].length, 10);
});

test("last_line_stays_left_aligned", () => {
  const words = ["hello", "world"];
  assert.deepEqual(textJustify(words, 16), ["hello world     "]);
  assert.deepEqual(words, ["hello", "world"]);
  const lines = textJustify(["What", "must", "be", "acknowledgment", "shall", "be"], 16);
  assert.deepEqual(lines, ["What   must   be", "acknowledgment  ", "shall be        "]);
  assert.deepEqual(lines.map((line) => line.length), [16, 16, 16]);
});

test("test_public_example_1", () => {
  assert.deepEqual(textJustify(["This", "is", "an", "example", "of", "text", "justification."], 16), ["This    is    an", "example  of text", "justification.  "]);
});

test("test_public_example_2", () => {
  assert.deepEqual(textJustify(["Science", "is", "what", "we", "understand", "well", "enough", "to", "explain", "to", "a", "computer.", "Art", "is", "everything", "else", "we", "do"], 20), ["Science  is  what we", "understand      well", "enough to explain to", "a  computer.  Art is", "everything  else  we", "do                  "]);
});
