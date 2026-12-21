import assert from "node:assert/strict";
import test from "node:test";

import { evaluate, parseExercise, parseRubric } from "../model/index.mjs";
import { assessCapacity, compareCapacity } from "../scenarios/capacity.mjs";

import exercise from "../../../system-designs/16-notifications/exercise.json" with { type: "json" };
import rubric from "../../../system-designs/16-notifications/rubric.json" with { type: "json" };
import scenario from "../../../system-designs/16-notifications/scenarios.json" with { type: "json" };
import reference from "../../../system-designs/16-notifications/reference-design.json" with { type: "json" };
import sharedScheduler from "../../../system-designs/16-notifications/fixtures/shared-scheduler.json" with { type: "json" };
import queuesOnly from "../../../system-designs/16-notifications/fixtures/queues-only.json" with { type: "json" };
import schedulerNotEnforced from "../../../system-designs/16-notifications/fixtures/scheduler-not-enforced.json" with { type: "json" };
import disconnectedDecoy from "../../../system-designs/16-notifications/fixtures/disconnected-decoy.json" with { type: "json" };
import missingRoute from "../../../system-designs/16-notifications/fixtures/missing-route.json" with { type: "json" };
import missingRetry from "../../../system-designs/16-notifications/fixtures/missing-retry.json" with { type: "json" };
import consentBypass from "../../../system-designs/16-notifications/fixtures/consent-bypass.json" with { type: "json" };
import unguardedProvider from "../../../system-designs/16-notifications/fixtures/unguarded-provider.json" with { type: "json" };
import outcomes from "../../../system-designs/16-notifications/fixtures/outcomes.json" with { type: "json" };
import conflict from "../../../system-designs/16-notifications/fixtures/capacity-conflict.json" with { type: "json" };

const BASELINE = {
  recipients: 3000000,
  windowSeconds: 1800,
  providerRequestsPerSecond: 2000,
  reservedRequestsPerSecond: 500,
  requestsPerRecipient: 1,
};

const RESULT_UNITS = {
  demandRequests: "request",
  demandPerSecond: "request/second",
  availablePerSecond: "request/second",
  attempts: "request",
  shortfall: "request",
  minimumSeconds: "second",
  planningMinutes: "minute",
};

function finding(result, ruleId) {
  return result.findings.find((item) => item.ruleId === ruleId);
}

function statusesOf(graph) {
  const result = evaluate(graph, rubric);
  assert.equal(result.ok, true);
  assert.equal(Object.hasOwn(result, "grade"), false);
  return {
    result,
    map: Object.fromEntries(result.findings.map((item) => [item.ruleId, item.status])),
  };
}

test("the notifications exercise and rubric are declarative names, not expressions", () => {
  assert.equal(parseExercise(exercise).ok, true);
  assert.equal(parseExercise(exercise).exercise.id, "notifications");
  assert.equal(parseRubric(rubric).ok, true);
  assert.equal(rubric.exerciseId, "notifications");
  assert.equal(rubric.rubricVersion, 1);
  for (const rule of rubric.rules) {
    assert.equal(rule.predicate.includes("("), false);
    assert.equal(typeof rule.predicate, "string");
  }
});

test("separate lanes and a shared scheduler meet the same required outcomes", () => {
  const lanes = statusesOf(reference);
  const scheduled = statusesOf(sharedScheduler);
  assert.deepEqual(lanes.map, outcomes.reference);
  assert.deepEqual(scheduled.map, outcomes["shared-scheduler"]);
  assert.deepEqual(lanes.map, scheduled.map);
  assert.equal(lanes.result.counts.Gap, 0);
  assert.equal(lanes.result.counts["Needs detail"], 0);
  assert.equal(lanes.result.counts.Discuss, 2);
  assert.equal(reference.nodes.some((node) => node.type === "scheduler"), false);
  assert.equal(Object.hasOwn(
    sharedScheduler.nodes.find((node) => node.id === "urgent-queue").config,
    "budgetPerSecond",
  ), false);
  assert.deepEqual(finding(lanes.result, "urgent-reservation").evidenceIds.nodes, ["urgent-queue"]);
  assert.deepEqual(finding(scheduled.result, "urgent-reservation").evidenceIds.nodes, ["clock"]);
  assert.equal(finding(lanes.result, "acceptance-latency").status, "Discuss");
  assert.equal(finding(lanes.result, "ambiguous-send").status, "Discuss");
});

test("separate queues do not reserve capacity unless a budget or enforced scheduler says so", () => {
  const queues = statusesOf(queuesOnly);
  assert.deepEqual(queues.map, outcomes["queues-only"]);
  assert.equal(finding(queues.result, "urgent-reservation").status, "Gap");
  assert.equal(queuesOnly.nodes.some((node) => node.type === "scheduler"), false);
  assert.equal(queuesOnly.nodes.filter((node) => node.type === "queue" && node.config.lane).length, 2);

  const lowBudget = structuredClone(reference);
  lowBudget.nodes.find((node) => node.id === "urgent-queue").config.budgetPerSecond = 499;
  assert.equal(finding(evaluate(lowBudget, rubric), "urgent-reservation").status, "Gap");

  const detached = structuredClone(queuesOnly);
  detached.nodes.push({
    id: "spare",
    type: "queue",
    label: "Detached budget",
    config: { lane: "urgent", budgetPerSecond: 500 },
  });
  const detachedResult = evaluate(detached, rubric);
  assert.equal(finding(detachedResult, "urgent-reservation").status, "Gap");
  assert.equal(JSON.stringify(detachedResult.findings).includes("spare"), false);

  const unlinked = structuredClone(reference);
  unlinked.edges = unlinked.edges.filter((edge) => edge.to !== "urgent-queue" && edge.from !== "urgent-queue");
  const unlinkedResult = evaluate(unlinked, rubric);
  assert.equal(finding(unlinkedResult, "urgent-reservation").status, "Gap");
  assert.equal(finding(unlinkedResult, "urgent-reservation").evidenceIds.nodes.includes("urgent-queue"), false);

  const floating = statusesOf(schedulerNotEnforced);
  assert.deepEqual(floating.map, outcomes["scheduler-not-enforced"]);
  assert.equal(schedulerNotEnforced.nodes.find((node) => node.id === "clock").config.reservationPerSecond, 500);
  assert.equal(schedulerNotEnforced.edges.some((edge) => edge.from === "clock"), false);
  assert.equal(finding(floating.result, "urgent-reservation").status, "Gap");

  const bulkOnly = structuredClone(sharedScheduler);
  bulkOnly.edges = bulkOnly.edges.filter((edge) => edge.id !== "k-urgent");
  assert.equal(finding(evaluate(bulkOnly, rubric), "urgent-reservation").status, "Gap");
});

test("a disconnected queue does not change a design that already reserves capacity", () => {
  const lanes = statusesOf(reference);
  const decoy = statusesOf(disconnectedDecoy);
  assert.deepEqual(decoy.map, outcomes["disconnected-decoy"]);
  assert.deepEqual(decoy.map, lanes.map);
  assert.equal(JSON.stringify(decoy.result.findings).includes("decoy"), false);
});

test("removing the urgent provider route is a delivery gap and not a reservation failure", () => {
  const result = statusesOf(missingRoute);
  assert.deepEqual(result.map, outcomes["missing-route"]);
  assert.equal(finding(result.result, "delivery-urgent").status, "Gap");
  assert.equal(finding(result.result, "delivery-bulk").status, "Met");
  assert.equal(finding(result.result, "urgent-reservation").status, "Met");
});

test("a dispatcher with a failure route but no attempt limit needs detail", () => {
  const result = statusesOf(missingRetry);
  assert.deepEqual(result.map, outcomes["missing-retry"]);
  assert.equal(finding(result.result, "urgent-failure").status, "Needs detail");
  assert.equal(finding(result.result, "urgent-failure").followUp, rubric.rules.find((rule) => rule.id === "urgent-failure").onMissing);
  assert.equal(finding(result.result, "bulk-failure").status, "Met");
});

test("a consent bypass is a gap even when another provider route is checked", () => {
  const result = statusesOf(consentBypass);
  assert.deepEqual(result.map, outcomes["consent-bypass"]);
  const consent = finding(result.result, "consent-and-expiry");
  assert.equal(consent.status, "Gap");
  assert.equal(consent.evidenceIds.edges.includes(outcomes.highlights["consent-bypass"].edge), true);
  assert.equal(finding(result.result, "delivery-urgent").status, "Met");
  assert.equal(finding(result.result, "guarded-dispatch").status, "Met");
  assert.equal(finding(result.result, "ambiguous-send").status, "Discuss");
});

test("an unguarded provider route fails even when another dispatcher is protected", () => {
  const result = statusesOf(unguardedProvider);
  assert.deepEqual(result.map, outcomes["unguarded-provider"]);
  const guard = finding(result.result, "guarded-dispatch");
  assert.equal(guard.status, "Gap");
  assert.equal(guard.evidenceIds.edges.includes(outcomes.highlights["unguarded-provider"].edge), true);
  assert.equal(finding(result.result, "urgent-failure").status, "Met");
  assert.equal(finding(result.result, "consent-and-expiry").status, "Met");
  assert.equal(finding(result.result, "acceptance-latency").status, "Discuss");
});

test("baseline capacity keeps unrounded attempts and rounds only planning minutes", () => {
  assert.deepEqual(scenario.baseline, BASELINE);
  assert.deepEqual(scenario.units, RESULT_UNITS);
  assert.deepEqual(conflict.inputs, BASELINE);
  const result = assessCapacity(BASELINE);
  assert.equal(result.ok, true);
  assert.equal(result.status, "infeasible");
  assert.deepEqual(result.units, RESULT_UNITS);
  assert.equal(result.availablePerSecond, 1500);
  assert.equal(result.demandRequests, 3000000);
  assert.deepEqual(result.demandPerSecond, { numerator: 5000, denominator: 3 });
  assert.equal(result.attempts, 2700000);
  assert.equal(result.shortfall, 300000);
  assert.equal(result.minimumSeconds, 2000);
  assert.equal(result.planningMinutes, 34);
  assert.equal(result.attempts, 1500 * 1800);
  assert.notEqual(result.attempts, 1667 * 1800);
  assert.equal(result.availablePerSecond, conflict.expected.availablePerSecond);
  assert.equal(result.attempts, conflict.expected.attempts);
  assert.equal(result.shortfall, conflict.expected.shortfall);
  assert.equal(result.minimumSeconds, conflict.expected.minimumSeconds);
  assert.equal(result.planningMinutes, conflict.expected.planningMinutes);
  assert.deepEqual(result.demandPerSecond, conflict.expected.demandPerSecond);
});

test("windows of 1799, 1800, and 2000 seconds keep the same reservation", () => {
  assert.deepEqual(scenario.windowsSeconds, [1799, 1800, 2000]);
  const expected = {
    1799: {
      attempts: 2698500,
      shortfall: 301500,
      status: "infeasible",
      demandPerSecond: { numerator: 3000000, denominator: 1799 },
    },
    1800: {
      attempts: 2700000,
      shortfall: 300000,
      status: "infeasible",
      demandPerSecond: { numerator: 5000, denominator: 3 },
    },
    2000: {
      attempts: 3000000,
      shortfall: 0,
      status: "feasible",
      demandPerSecond: 1500,
    },
  };
  for (const windowSeconds of scenario.windowsSeconds) {
    const result = assessCapacity({ ...BASELINE, windowSeconds });
    const want = expected[windowSeconds];
    assert.equal(result.availablePerSecond, 1500);
    assert.equal(result.minimumSeconds, 2000);
    assert.equal(result.planningMinutes, 34);
    assert.equal(result.attempts, want.attempts);
    assert.equal(result.shortfall, want.shortfall);
    assert.equal(result.status, want.status);
    assert.deepEqual(result.demandPerSecond, want.demandPerSecond);
  }
});

test("negative inputs and a zero window are rejected without a quotient", () => {
  for (const key of [
    "recipients",
    "windowSeconds",
    "providerRequestsPerSecond",
    "reservedRequestsPerSecond",
    "requestsPerRecipient",
    "queueDepth",
  ]) {
    const result = assessCapacity({ ...BASELINE, [key]: -1 });
    assert.equal(result.ok, false);
    assert.equal(result.status, "invalid");
    assert.equal(result.attempts, undefined);
    assert.equal(result.shortfall, undefined);
    assert.equal(result.minimumSeconds, undefined);
    assert.equal(result.planningMinutes, undefined);
    assert.equal(JSON.stringify(result).includes("Infinity"), false);
    assert.equal(JSON.stringify(result).includes("NaN"), false);
  }

  const fraction = assessCapacity({ ...BASELINE, windowSeconds: 1800.5 });
  assert.equal(fraction.status, "invalid");
  assert.equal(fraction.attempts, undefined);

  const zeroWindow = assessCapacity({ ...BASELINE, windowSeconds: 0 });
  assert.equal(zeroWindow.status, "invalid");
  assert.equal(zeroWindow.demandPerSecond, undefined);
  assert.equal(JSON.stringify(zeroWindow).includes("Infinity"), false);

  const overReserved = assessCapacity({ ...BASELINE, reservedRequestsPerSecond: 2001 });
  assert.equal(overReserved.status, "invalid");
  assert.equal(overReserved.minimumSeconds, undefined);
  assert.equal(JSON.stringify(overReserved).includes("Infinity"), false);
});

test("zero remaining capacity reports the full shortfall and does not divide", () => {
  const result = assessCapacity({ ...BASELINE, reservedRequestsPerSecond: 2000 });
  assert.equal(result.ok, true);
  assert.equal(result.status, "infeasible");
  assert.equal(result.availablePerSecond, 0);
  assert.equal(result.attempts, 0);
  assert.equal(result.shortfall, 3000000);
  assert.equal(result.minimumSeconds, null);
  assert.equal(result.planningMinutes, null);
  assert.equal(JSON.stringify(result).includes("Infinity"), false);
  assert.equal(JSON.stringify(result).includes("NaN"), false);
});

test("increasing only queue depth leaves the shortfall unchanged", () => {
  const plain = assessCapacity(BASELINE);
  const shallow = assessCapacity({ ...BASELINE, queueDepth: 1 });
  const deep = assessCapacity({ ...BASELINE, queueDepth: 1000000000 });
  assert.equal(plain.shortfall, 300000);
  assert.deepEqual(shallow, plain);
  assert.deepEqual(deep, plain);
});

test("missing assumptions leave capacity pending", () => {
  for (const key of Object.keys(BASELINE)) {
    const input = { ...BASELINE };
    delete input[key];
    const result = assessCapacity(input);
    assert.equal(result.ok, true);
    assert.equal(result.status, "pending");
    assert.equal(result.availablePerSecond, undefined);
    assert.equal(result.attempts, undefined);
    assert.equal(result.shortfall, undefined);
    assert.equal(result.minimumSeconds, undefined);
    assert.equal(result.planningMinutes, undefined);
  }
  assert.equal(assessCapacity({}).status, "pending");
});

test("scenario infeasibility is separate from design gaps and an alternative can keep the reservation", () => {
  const design = statusesOf(reference);
  assert.equal(design.result.counts.Gap, 0);
  assert.equal(conflict.expected.scenarioStatus, "infeasible");
  assert.equal(conflict.expected.shortfall, 300000);
  const alternative = { ...scenario.baseline, ...scenario.alternative };
  assert.equal(alternative.reservedRequestsPerSecond, 500);
  assert.equal(scenario.baseline.reservedRequestsPerSecond, 500);
  const compared = compareCapacity(scenario.baseline, alternative);
  assert.equal(compared.baseline.status, "infeasible");
  assert.equal(compared.baseline.availablePerSecond, 1500);
  assert.equal(compared.baseline.attempts, 2700000);
  assert.equal(compared.baseline.shortfall, 300000);
  assert.equal(compared.baseline.minimumSeconds, 2000);
  assert.equal(compared.baseline.planningMinutes, 34);
  assert.equal(compared.alternative.status, "feasible");
  assert.equal(compared.alternative.availablePerSecond, 1500);
  assert.equal(compared.alternative.attempts, 3000000);
  assert.equal(compared.alternative.shortfall, 0);
  assert.equal(compared.alternative.minimumSeconds, 2000);
  assert.equal(compared.alternative.planningMinutes, 34);
  assert.equal(finding(design.result, "ambiguous-send").status, "Discuss");
  assert.equal(finding(design.result, "acceptance-latency").status, "Discuss");
  assert.equal(Object.hasOwn(compared.baseline, "grade"), false);
});

test("planning minutes round up only when the duration is not already a whole minute", () => {
  const fractional = assessCapacity({ ...BASELINE, recipients: 3000001 });
  assert.deepEqual(fractional.minimumSeconds, { numerator: 3000001, denominator: 1500 });
  assert.equal(fractional.planningMinutes, 34);
  assert.notEqual(fractional.minimumSeconds, 2001);

  const exactMinutes = assessCapacity({
    ...BASELINE,
    recipients: 2970000,
    windowSeconds: 1980,
  });
  assert.equal(exactMinutes.minimumSeconds, 1980);
  assert.equal(exactMinutes.planningMinutes, 33);
  assert.equal(exactMinutes.shortfall, 0);
  assert.equal(exactMinutes.attempts, 2970000);
});

test("contributor text in a capacity input is not executed", () => {
  let called = false;
  globalThis.trapCapacity = () => {
    called = true;
  };
  try {
    const result = assessCapacity({ ...BASELINE, recipients: "trapCapacity()" });
    assert.equal(called, false);
    assert.equal(result.status, "invalid");
    assert.equal(result.attempts, undefined);
    assert.equal(statusesOf(reference).result.ok, true);
    assert.equal(called, false);
  } finally {
    delete globalThis.trapCapacity;
  }
});
