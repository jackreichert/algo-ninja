import assert from "node:assert/strict";
import test from "node:test";

import { evaluate, parseExercise, parseRubric } from "../model/index.mjs";
import { compareAllocations, skewedDemand, sustainedAdmission } from "../scenarios/allocation.mjs";

import exercise from "../../../system-designs/15-rate-limiter/exercise.json" with { type: "json" };
import rubric from "../../../system-designs/15-rate-limiter/rubric.json" with { type: "json" };
import reference from "../../../system-designs/15-rate-limiter/reference-design.json" with { type: "json" };
import weighted from "../../../system-designs/15-rate-limiter/fixtures/weighted-split.json" with { type: "json" };
import skew from "../../../system-designs/15-rate-limiter/fixtures/skew.json" with { type: "json" };
import partition from "../../../system-designs/15-rate-limiter/fixtures/partition.json" with { type: "json" };
import decoy from "../../../system-designs/15-rate-limiter/fixtures/disconnected-decoy.json" with { type: "json" };
import uncoordinated from "../../../system-designs/15-rate-limiter/fixtures/uncoordinated.json" with { type: "json" };
import burstOver from "../../../system-designs/15-rate-limiter/fixtures/burst-over.json" with { type: "json" };
import refillOver from "../../../system-designs/15-rate-limiter/fixtures/refill-over.json" with { type: "json" };
import outcomes from "../../../system-designs/15-rate-limiter/fixtures/outcomes.json" with { type: "json" };

const BUDGET = { refillPerSecond: 600, burstTokens: 1200 };

function regionsOf(graph) {
  return graph.nodes
    .filter((node) => node.type === "api" && node.config.refillPerSecond !== undefined)
    .map((node) => ({
      refillPerSecond: node.config.refillPerSecond,
      burstTokens: node.config.burstTokens,
    }));
}

function budgetOf(graph) {
  const node = graph.nodes.find((item) => item.type === "service" && item.config.role === "budget");
  return {
    refillPerSecond: node.config.refillPerSecond,
    burstTokens: node.config.burstTokens,
  };
}

function finding(result, ruleId) {
  return result.findings.find((item) => item.ruleId === ruleId);
}

function statusesOf(graph) {
  const result = evaluate(graph, rubric);
  assert.equal(result.ok, true);
  return {
    result,
    map: Object.fromEntries(result.findings.map((item) => [item.ruleId, item.status])),
  };
}

test("the rate limiter bundle names predicates and keeps the two allocations inside one budget", () => {
  assert.equal(parseExercise(exercise).ok, true);
  assert.equal(parseExercise(exercise).exercise.id, "rate-limiter");
  assert.equal(parseRubric(rubric).ok, true);
  for (const rule of rubric.rules) {
    assert.equal(typeof rule.predicate, "string");
    assert.equal(rule.predicate.includes("("), false);
  }

  const even = compareAllocations(regionsOf(reference), budgetOf(reference));
  const second = compareAllocations(regionsOf(weighted), budgetOf(weighted));
  assert.deepEqual(budgetOf(reference), BUDGET);
  assert.deepEqual(budgetOf(weighted), BUDGET);
  assert.equal(even.regions, 3);
  assert.equal(even.refillPerSecond, 600);
  assert.equal(even.burstTokens, 1200);
  assert.equal(even.refillWithinBudget, true);
  assert.equal(even.burstWithinBudget, true);
  assert.equal(even.refillCopied, false);
  assert.equal(even.burstCopied, false);
  assert.equal(second.refillPerSecond, 600);
  assert.equal(second.burstTokens, 1200);
  assert.equal(second.refillWithinBudget, true);
  assert.equal(second.burstWithinBudget, true);
  assert.notDeepEqual(regionsOf(reference), regionsOf(weighted));

  const copied = compareAllocations(regionsOf(uncoordinated), budgetOf(uncoordinated));
  assert.equal(copied.refillWithinBudget, false);
  assert.equal(copied.burstWithinBudget, false);
  assert.equal(copied.refillCopied, true);
  assert.equal(copied.burstCopied, true);

  const burstOnly = compareAllocations(regionsOf(burstOver), budgetOf(burstOver));
  assert.equal(burstOnly.refillWithinBudget, true);
  assert.equal(burstOnly.burstWithinBudget, false);
  assert.equal(burstOnly.burstCopied, false);

  const refillOnly = compareAllocations(regionsOf(refillOver), budgetOf(refillOver));
  assert.equal(refillOnly.refillWithinBudget, false);
  assert.equal(refillOnly.burstWithinBudget, true);
  assert.equal(refillOnly.refillCopied, false);
});

test("a full bucket plus one second of refill admits 1800, and 90 percent skew still rejects", () => {
  const admitted = sustainedAdmission(BUDGET.burstTokens, BUDGET.refillPerSecond, 1);
  assert.equal(admitted.ok, true);
  assert.equal(admitted.admitted, 1800);

  const regions = regionsOf(skew);
  const hot = skewedDemand(BUDGET.refillPerSecond, 9, 10);
  assert.equal(hot.ok, true);
  assert.equal(hot.demand, 540);
  const spareRefill = regions[1].refillPerSecond + regions[2].refillPerSecond;
  assert.equal(hot.demand > regions[0].refillPerSecond, true);
  assert.equal(spareRefill > 0, true);

  const burstDemand = skewedDemand(admitted.admitted, 9, 10);
  const local = sustainedAdmission(regions[0].burstTokens, regions[0].refillPerSecond, 1);
  assert.equal(burstDemand.demand, 1620);
  assert.equal(local.admitted, 600);
  assert.equal(burstDemand.demand > local.admitted, true);
  const spareBurst = sustainedAdmission(regions[1].burstTokens, regions[1].refillPerSecond, 1).admitted
    + sustainedAdmission(regions[2].burstTokens, regions[2].refillPerSecond, 1).admitted;
  assert.equal(spareBurst > 0, true);
});

test("allocation fixtures match their findings, and diagram shape is not a latency measurement", () => {
  const referenceStatus = statusesOf(reference);
  const weightedStatus = statusesOf(weighted);
  assert.deepEqual(referenceStatus.map, outcomes.reference);
  assert.deepEqual(weightedStatus.map, outcomes["weighted-split"]);
  assert.deepEqual(referenceStatus.map, weightedStatus.map);
  assert.equal(referenceStatus.result.counts.Gap, 0);
  assert.equal(referenceStatus.result.counts["Needs detail"], 0);
  assert.equal(referenceStatus.result.counts.Discuss, 3);

  assert.deepEqual(statusesOf(skew).map, outcomes.skew);
  assert.deepEqual(statusesOf(partition).map, outcomes.partition);
  assert.deepEqual(statusesOf(decoy).map, outcomes["disconnected-decoy"]);
  assert.equal(decoy.nodes.some((node) => node.id === "decoy"), true);
  assert.equal(JSON.stringify(statusesOf(decoy).result.findings).includes("decoy"), false);

  const copied = statusesOf(uncoordinated);
  assert.deepEqual(copied.map, outcomes.uncoordinated);
  assert.equal(finding(copied.result, "shared-refill").status, "Gap");
  assert.equal(finding(copied.result, "shared-burst").status, "Gap");
  assert.equal(finding(copied.result, "copied-refill").status, "Gap");
  assert.equal(finding(copied.result, "copied-burst").status, "Gap");

  const burst = statusesOf(burstOver);
  assert.deepEqual(burst.map, outcomes["burst-over"]);
  assert.equal(finding(burst.result, "shared-refill").status, "Met");
  assert.equal(finding(burst.result, "shared-burst").status, "Gap");

  const refill = statusesOf(refillOver);
  assert.deepEqual(refill.map, outcomes["refill-over"]);
  assert.equal(finding(refill.result, "shared-refill").status, "Gap");
  assert.equal(finding(refill.result, "shared-burst").status, "Met");

  const shaped = statusesOf(partition);
  assert.equal(partition.nodes.some((node) => node.id === "hop"), true);
  assert.equal(partition.nodes.some((node) => node.id === "far"), true);
  assert.equal(finding(shaped.result, "admission-latency").status, "Discuss");
  assert.equal(finding(shaped.result, "partition").status, "Discuss");
  assert.equal(finding(shaped.result, "billing-cap").status, "Discuss");
  assert.deepEqual(finding(shaped.result, "admission-latency").evidenceIds, { nodes: [], edges: [] });

  const measured = structuredClone(reference);
  measured.nodes.find((node) => node.id === "budget").config.measuredMilliseconds = 5;
  const measuredResult = evaluate(measured, rubric);
  assert.equal(finding(measuredResult, "admission-latency").status, "Met");
  assert.deepEqual(finding(measuredResult, "admission-latency").evidenceIds.nodes, ["budget"]);

  const slow = structuredClone(reference);
  slow.nodes.find((node) => node.id === "budget").config.measuredMilliseconds = 6;
  assert.equal(finding(evaluate(slow, rubric), "admission-latency").status, "Gap");

  const moved = structuredClone(partition);
  moved.view = { positions: { client: [0, 0], far: [4000, 4000] } };
  assert.equal(finding(evaluate(moved, rubric), "admission-latency").status, "Discuss");
  assert.deepEqual(finding(evaluate(moved, rubric), "admission-latency").evidenceIds.edges, []);
});
