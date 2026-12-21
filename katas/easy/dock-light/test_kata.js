import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const kata = await loadKata(kataDir);
const { dockLight } = kata;

test("examples_1", () => {
  assert.equal(dockLight([]), "red");
});

test("examples_2", () => {
  assert.equal(dockLight(["arrive", "clear"]), "green");
});

test("examples_3", () => {
  assert.equal(dockLight(["arrive", "clear", "leave"]), "red");
});

test("examples_4", () => {
  assert.equal(dockLight(["clear"]), null);
});

test("examples_5", () => {
  assert.equal(dockLight(["arrive", "arrive"]), null);
});

test("examples_6", () => {
  assert.equal(dockLight(["arrive", "leave"]), null);
});

test("examples_7", () => {
  assert.equal(dockLight(["arrive", "clear", "clear"]), null);
});

test("cycles and illegal words_1", () => {
  assert.equal(dockLight(["arrive", "clear", "leave", "arrive"]), "amber");
});

test("cycles and illegal words_2", () => {
  assert.equal(dockLight(["arrive", "clear", "leave", "arrive", "clear", "leave"]), "red");
});

test("cycles and illegal words_3", () => {
  assert.equal(dockLight(["leave"]), null);
});

test("cycles and illegal words_4", () => {
  assert.equal(dockLight(["arrive", "clear", "arrive"]), null);
});

test("cycles and illegal words_5", () => {
  assert.equal(dockLight(["green"]), null);
});

test("cycles and illegal words_6", () => {
  assert.equal(dockLight(["Arrive"]), null);
});

test("cycles and illegal words_7", () => {
  assert.equal(dockLight(["arrive", ""]), null);
});

test("cycles and illegal words_8", () => {
  assert.equal(dockLight(["arrive", "clear", "leave", "clear"]), null);
});

test("leaves the log unchanged", () => {
  const events = ["arrive", "nope"];
  assert.equal(dockLight(events), null);
  assert.deepEqual(events, ["arrive", "nope"]);
});
