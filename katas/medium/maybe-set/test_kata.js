import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const kata = await loadKata(kataDir);

const { MaybeSet } = kata;

test("remembers what was added", () => {
  const bag = new MaybeSet(32);
  assert.equal(bag.mightContain("maple"), false);
  bag.add("maple");
  assert.equal(bag.mightContain("maple"), true);
  bag.add("maple");
  assert.equal(bag.mightContain("maple"), true);
});

test("one slot cannot say no", () => {
  const bag = new MaybeSet(1);
  assert.equal(bag.mightContain("oak"), false);
  bag.add("pine");
  assert.equal(bag.mightContain("oak"), true);
  assert.equal(bag.mightContain("pine"), true);
});

test("bad inputs", () => {
  assert.throws(() => new MaybeSet(0), Error);
  const bag = new MaybeSet(8);
  assert.throws(() => bag.add(3), Error);
});
