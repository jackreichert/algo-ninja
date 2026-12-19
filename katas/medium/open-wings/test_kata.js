import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const kata = await loadKata(kataDir);
const { countOpenWings } = kata;

void readFileSync;

test("test_examples", () => {
  assert.equal(countOpenWings([".##", ".#.", "##."]), 2);
  assert.equal(countOpenWings([".#", "#."]), 2);
  assert.equal(countOpenWings(["..."]), 1);
  assert.equal(countOpenWings(["###"]), 0);
  assert.equal(countOpenWings([]), 0);
});

test("test_shapes", () => {
  assert.equal(countOpenWings(["."]), 1);
  assert.equal(countOpenWings(["#"]), 0);
  assert.equal(countOpenWings(["", ""]), 0);
  assert.equal(countOpenWings([".#.", "#.#", ".#."]), 5);
  assert.equal(countOpenWings(["....", "...."]), 1);
});

test("test_does_not_need_to_keep_the_plan_but_leaves_it_readable", () => {
  const plan = [".#", "#."];
  assert.equal(countOpenWings(plan), 2);
  assert.deepEqual(plan, [".#", "#."]);
});

test("test_rejects_bad_plans", () => {
  assert.throws(() => countOpenWings(["..", "."]), Error);
  assert.throws(() => countOpenWings([".x"]), Error);
});

test("diagonal checkerboard", () => {
  assert.deepEqual(countOpenWings([".#.", "#.#", ".#."]), 5);
});
