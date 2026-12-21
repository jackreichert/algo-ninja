import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { WildPrefix } = await loadKata(kataDir);

test("examples", () => {
  const words = new WildPrefix();
  words.insert("bad");
  words.insert("dad");
  assert.equal(words.search("pad"), false);
  assert.equal(words.search("bad"), true);
  assert.equal(words.search(".ad"), true);
  assert.equal(words.search("b."), false);
  assert.equal(words.search("..."), true);
});

test("dot is one character", () => {
  const words = new WildPrefix();
  words.insert("bad");
  assert.equal(words.search("b.d"), true);
  assert.equal(words.search("b."), false);
  assert.equal(words.search(""), false);
});

test("a dollar is an ordinary character", () => {
  const words = new WildPrefix();
  words.insert("$");
  assert.equal(words.search("."), true);
  assert.equal(words.search(""), false);
  words.insert("a");
  words.insert("a$");
  assert.equal(words.search("a"), true);
  assert.equal(words.search("a$"), true);
  assert.equal(words.search("a."), true);
});
