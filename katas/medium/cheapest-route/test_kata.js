import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { cheapestRoute } = await loadKata(kataDir);

function relax(towns, roads, start, end) {
  const graph = [];
  for (let town = 0; town < towns; town += 1) {
    graph.push([]);
  }
  for (const road of roads) {
    graph[road[0]].push([road[1], road[2]]);
  }
  const dist = new Array(towns).fill(null);
  dist[start] = 0;
  let changed = true;
  while (changed) {
    changed = false;
    for (let town = 0; town < towns; town += 1) {
      if (dist[town] === null) {
        continue;
      }
      for (const edge of graph[town]) {
        const nxtCost = dist[town] + edge[1];
        if (dist[edge[0]] === null || nxtCost < dist[edge[0]]) {
          dist[edge[0]] = nxtCost;
          changed = true;
        }
      }
    }
  }
  return dist[end];
}

test("example", () => {
  const roads = [[0, 1, 1], [0, 2, 4], [1, 2, 1], [1, 3, 6], [2, 3, 2]];
  const snapshot = roads.map((road) => road.slice());
  assert.equal(cheapestRoute(4, roads, 0, 3), 4);
  assert.deepEqual(roads, snapshot);
  assert.equal(cheapestRoute(4, roads, 3, 3), 0);
  assert.equal(cheapestRoute(4, roads, 3, 0), null);
});

test("example_1", () => {
  assert.equal(cheapestRoute(3, [[0, 1, 0], [1, 2, 0]], 0, 2), 0);
});

test("example_2", () => {
  assert.equal(cheapestRoute(2, [[0, 1, 5], [0, 1, 2]], 0, 1), 2);
});

test("example_3", () => {
  assert.equal(cheapestRoute(2, [[0, 1, 3]], 1, 0), null);
});

test("matches relaxation", () => {
  const roads = [[0, 1, 4], [0, 2, 1], [2, 1, 1], [1, 3, 1], [2, 3, 5], [3, 4, 2]];
  for (let start = 0; start < 5; start += 1) {
    for (let end = 0; end < 5; end += 1) {
      assert.equal(cheapestRoute(5, roads, start, end), relax(5, roads, start, end));
    }
  }
});

test("invalid", () => {
  assert.throws(() => cheapestRoute(0, [], 0, 0), Error);
  assert.throws(() => cheapestRoute(2, [[0, 1, -1]], 0, 1), Error);
  assert.throws(() => cheapestRoute(1, [[0, 0, -1]], 0, 0), Error);
  assert.throws(() => cheapestRoute(2, [[0, 2, 1]], 0, 1), Error);
  assert.throws(() => cheapestRoute(2, [[0, 1]], 0, 1), Error);
});

test("zero cost cycle and parallel roads", () => {
  assert.deepEqual(cheapestRoute(3, [[0, 1, 9], [0, 1, 0], [1, 0, 0], [1, 2, 2]], 0, 2), 2);
});

test("reject numeric strings in roads", () => {
  assert.throws(() => cheapestRoute(1, [[0, 0, "1"]], 0, 0), Error);
});

test("test_public_example_1", () => {
  assert.deepEqual(cheapestRoute(4, [[0, 1, 1], [0, 2, 4], [1, 2, 1], [1, 3, 6], [2, 3, 2]], 0, 3), 4);
});

test("test_public_example_2", () => {
  assert.deepEqual(cheapestRoute(4, [[0, 1, 1], [0, 2, 4], [1, 2, 1], [1, 3, 6], [2, 3, 2]], 3, 3), 0);
});

test("test_public_example_3", () => {
  assert.deepEqual(cheapestRoute(4, [[0, 1, 1], [0, 2, 4], [1, 2, 1], [1, 3, 6], [2, 3, 2]], 3, 0), null);
});
