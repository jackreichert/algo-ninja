import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { guidedRoute } = await loadKata(kataDir);

test("uses an estimate", () => {
  if (process.env.DOJO_REFERENCE === "1") {
    return;
  }
  const source = readFileSync(path.join(kataDir, "solution.js"), "utf8");
  assert.equal(source.includes("abs("), true);
});

function relax(plan) {
  const rows = plan.length;
  const cols = plan[0].length;
  let start = null;
  let end = null;
  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      if (plan[row][col] === "S") {
        start = [row, col];
      } else if (plan[row][col] === "E") {
        end = [row, col];
      }
    }
  }
  function enter(cell) {
    return cell === "." || cell === "E" ? 1 : Number(cell);
  }
  const dist = new Map();
  dist.set(start[0] + "," + start[1], 0);
  let changed = true;
  while (changed) {
    changed = false;
    for (const [key, soFar] of [...dist.entries()]) {
      const parts = key.split(",");
      const row = Number(parts[0]);
      const col = Number(parts[1]);
      const steps = [[1, 0], [-1, 0], [0, 1], [0, -1]];
      for (const step of steps) {
        const nxtRow = row + step[0];
        const nxtCol = col + step[1];
        if (!(nxtRow >= 0 && nxtRow < rows && nxtCol >= 0 && nxtCol < cols)) {
          continue;
        }
        const cell = plan[nxtRow][nxtCol];
        if (cell === "#" || cell === "S") {
          continue;
        }
        const nxt = soFar + enter(cell);
        const nxtKey = nxtRow + "," + nxtCol;
        if (!dist.has(nxtKey) || nxt < dist.get(nxtKey)) {
          dist.set(nxtKey, nxt);
          changed = true;
        }
      }
    }
  }
  return dist.has(end[0] + "," + end[1]) ? dist.get(end[0] + "," + end[1]) : null;
}

test("examples", () => {
  const plan = ["S.9", ".2E"];
  assert.equal(guidedRoute(plan), 4);
  assert.deepEqual(plan, ["S.9", ".2E"]);
});

test("examples_1", () => {
  assert.equal(guidedRoute(["S.9E", "...."]), 5);
});

test("examples_2", () => {
  assert.equal(guidedRoute(["SE"]), 1);
});

test("examples_3", () => {
  assert.equal(guidedRoute(["S#E"]), null);
});

test("examples_4", () => {
  assert.equal(guidedRoute(["S2E"]), 3);
});

test("examples_5", () => {
  assert.equal(guidedRoute(["S", "E"]), 1);
});

test("examples_6", () => {
  assert.equal(guidedRoute(["S9", ".E"]), 2);
});

test("matches relaxation", () => {
  const plans = [
    ["S.9", ".2E"],
    ["S.9E", "...."],
    ["S.", ".#", ".E"],
    ["S#", "#E"],
    ["S8.", ".2E"],
    ["S.2", "#.E"],
  ];
  for (const plan of plans) {
    assert.equal(guidedRoute(plan), relax(plan));
  }
});

test("invalid", () => {
  const plans = [[], ["S.", "E"], ["SX"], ["SS"], ["EE"], [".."], ["SEE"], [""], ["S1E"], ["S0E"]];
  for (const plan of plans) {
    assert.throws(() => guidedRoute(plan), Error);
  }
});

test("cheaper longer detour", () => {
  assert.deepEqual(guidedRoute(["S99E", "...."]), 5);
});

test("test_public_example_1", () => {
  assert.deepEqual(guidedRoute(["S.9", ".2E"]), 4);
});
