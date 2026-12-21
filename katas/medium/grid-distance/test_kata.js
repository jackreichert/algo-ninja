import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const kata = await loadKata(kataDir);
const { gridDistance } = kata;

test("examples", () => {
  const plan = ["S.", ".#", ".E"];
  assert.equal(gridDistance(plan), 3);
  assert.deepEqual(plan, ["S.", ".#", ".E"]);
});

test("examples_1", () => {
  assert.equal(gridDistance(["S#E"]), null);
});

test("examples_2", () => {
  assert.equal(gridDistance(["SE"]), 1);
});

test("examples_3", () => {
  assert.equal(gridDistance(["S.E"]), 2);
});

test("routes_1", () => {
  assert.equal(gridDistance(["S", "E"]), 1);
});

test("routes_2", () => {
  assert.equal(gridDistance(["S#", "#E"]), null);
});

test("routes_3", () => {
  assert.equal(gridDistance(["SE", ".."]), 1);
});

test("routes_4", () => {
  assert.equal(gridDistance(["S.", "##", ".E"]), null);
});

test("invalid", () => {
  const plans = [[], ["S.", "E"], ["SX"], ["SS"], ["EE"], [".."], ["SEE"], [""]];
  for (const plan of plans) {
    assert.throws(() => gridDistance(plan), Error);
  }
});

void readFileSync;

test("diagonal exit behind walls", () => {
  assert.deepEqual(gridDistance(["S#", "#E"]), null);
});

test("test_public_example_1", () => {
  assert.deepEqual(gridDistance(["S.", ".#", ".E"]), 3);
});
