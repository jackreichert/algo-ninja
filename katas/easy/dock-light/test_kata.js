import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const kata = await loadKata(kataDir);
const { dockLight } = kata;

test("examples", () => {
  assert.equal(dockLight([]), "red");
  assert.equal(dockLight(["arrive", "clear"]), "green");
  assert.equal(dockLight(["arrive", "clear", "leave"]), "red");
  assert.equal(dockLight(["clear"]), null);
  assert.equal(dockLight(["arrive", "arrive"]), null);
  assert.equal(dockLight(["arrive", "leave"]), null);
  assert.equal(dockLight(["arrive", "clear", "clear"]), null);
});

test("cycles and illegal words", () => {
  assert.equal(dockLight(["arrive", "clear", "leave", "arrive"]), "amber");
  assert.equal(dockLight(["arrive", "clear", "leave", "arrive", "clear", "leave"]), "red");
  assert.equal(dockLight(["leave"]), null);
  assert.equal(dockLight(["arrive", "clear", "arrive"]), null);
  assert.equal(dockLight(["green"]), null);
  assert.equal(dockLight(["Arrive"]), null);
  assert.equal(dockLight(["arrive", ""]), null);
  assert.equal(dockLight(["arrive", "clear", "leave", "clear"]), null);
});

test("leaves the log unchanged", () => {
  const events = ["arrive", "nope"];
  assert.equal(dockLight(events), null);
  assert.deepEqual(events, ["arrive", "nope"]);
});
