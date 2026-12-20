import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const kata = await loadKata(kataDir);
const { liveTally } = kata;

test("examples", () => {
  assert.equal(liveTally([]), 0);
  assert.equal(liveTally(["arm", "tick", "tick", "drop"]), 2);
  assert.equal(liveTally(["arm", "tick"]), 1);
  assert.equal(liveTally(["tick"]), null);
  assert.equal(liveTally(["drop"]), null);
  assert.equal(liveTally(["arm", "arm"]), null);
  assert.equal(liveTally(["arm", "drop", "tick"]), null);
  assert.equal(liveTally(["arm", "tick", "drop", "arm", "tick", "tick"]), 3);
});

test("stretches", () => {
  assert.equal(liveTally(["arm"]), 0);
  assert.equal(liveTally(["arm", "drop"]), 0);
  assert.equal(liveTally(["arm", "tick", "tick", "tick", "drop", "arm"]), 3);
  assert.equal(liveTally(["arm", "drop", "arm", "drop"]), 0);
  assert.equal(liveTally(["arm", "tick", "drop", "drop"]), null);
  assert.equal(liveTally(["arm", "tick", "arm"]), null);
  assert.equal(liveTally(["tick", "arm"]), null);
  assert.equal(liveTally(["arm", "tock"]), null);
  assert.equal(liveTally(["Arm"]), null);
});

test("leaves the log unchanged", () => {
  const events = ["arm", "tick", "nope"];
  assert.equal(liveTally(events), null);
  assert.deepEqual(events, ["arm", "tick", "nope"]);
});
