import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const kata = await loadKata(kataDir);
const { liveTally } = kata;

test("examples_1", () => {
  assert.equal(liveTally([]), 0);
});

test("examples_2", () => {
  assert.equal(liveTally(["arm", "tick", "tick", "drop"]), 2);
});

test("examples_3", () => {
  assert.equal(liveTally(["arm", "tick"]), 1);
});

test("examples_4", () => {
  assert.equal(liveTally(["tick"]), null);
});

test("examples_5", () => {
  assert.equal(liveTally(["drop"]), null);
});

test("examples_6", () => {
  assert.equal(liveTally(["arm", "arm"]), null);
});

test("examples_7", () => {
  assert.equal(liveTally(["arm", "drop", "tick"]), null);
});

test("examples_8", () => {
  assert.equal(liveTally(["arm", "tick", "drop", "arm", "tick", "tick"]), 3);
});

test("stretches_1", () => {
  assert.equal(liveTally(["arm"]), 0);
});

test("stretches_2", () => {
  assert.equal(liveTally(["arm", "drop"]), 0);
});

test("stretches_3", () => {
  assert.equal(liveTally(["arm", "tick", "tick", "tick", "drop", "arm"]), 3);
});

test("stretches_4", () => {
  assert.equal(liveTally(["arm", "drop", "arm", "drop"]), 0);
});

test("stretches_5", () => {
  assert.equal(liveTally(["arm", "tick", "drop", "drop"]), null);
});

test("stretches_6", () => {
  assert.equal(liveTally(["arm", "tick", "arm"]), null);
});

test("stretches_7", () => {
  assert.equal(liveTally(["tick", "arm"]), null);
});

test("stretches_8", () => {
  assert.equal(liveTally(["arm", "tock"]), null);
});

test("stretches_9", () => {
  assert.equal(liveTally(["Arm"]), null);
});

test("leaves the log unchanged", () => {
  const events = ["arm", "tick", "nope"];
  assert.equal(liveTally(events), null);
  assert.deepEqual(events, ["arm", "tick", "nope"]);
});
