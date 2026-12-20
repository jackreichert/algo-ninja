import { parseRubric } from "../model/exercise.mjs";
import { issue } from "../model/safety.mjs";
import { compareText, indexGraph, normalizeGraph } from "./graph.mjs";
import { PREDICATE_NAMES, SEVERITY, runPredicate, validatePredicate } from "./predicates.mjs";

export { PREDICATE_NAMES };

export const FINDING_STATUSES = Object.freeze(["Met", "Gap", "Needs detail", "Discuss"]);

function errorResult(errors) {
  return { ok: false, errors };
}

function countsOf(findings) {
  const counts = { Met: 0, Gap: 0, "Needs detail": 0, Discuss: 0 };
  for (const finding of findings) counts[finding.status] += 1;
  return counts;
}

function orderFindings(findings) {
  return [...findings].sort((left, right) => {
    const byStatus = SEVERITY.indexOf(left.status) - SEVERITY.indexOf(right.status);
    if (byStatus !== 0) return byStatus;
    return compareText(left.ruleId, right.ruleId);
  });
}

function applyRule(index, rule) {
  const result = runPredicate(rule.predicate, rule.params, index, 0);
  return {
    ruleId: rule.id,
    status: result.status,
    explanation: result.explanation,
    followUp: result.status === "Met" ? "" : rule.onMissing,
    evidenceIds: result.evidence,
  };
}

// Names select fixed predicates. Contributor strings are never evaluated.
export function evaluate(graph, rubric) {
  const parsed = parseRubric(rubric);
  if (!parsed.ok) return errorResult(parsed.errors);
  const normalized = normalizeGraph(graph);
  if (!normalized.ok) return errorResult(normalized.errors);
  if (normalized.graph.exerciseId !== parsed.rubric.exerciseId) {
    return errorResult([issue(
      "exercise-mismatch",
      "exerciseId",
      `Graph exercise "${normalized.graph.exerciseId}" does not match rubric "${parsed.rubric.exerciseId}".`,
    )]);
  }
  const errors = [];
  for (let index = 0; index < parsed.rubric.rules.length; index += 1) {
    const rule = parsed.rubric.rules[index];
    validatePredicate(rule.predicate, rule.params, `rules[${index}]`, errors, 0);
  }
  if (errors.length) return errorResult(errors);
  const indexed = indexGraph(normalized.graph);
  const findings = parsed.rubric.rules.map((rule) => applyRule(indexed, rule));
  return {
    ok: true,
    rubricVersion: parsed.rubric.rubricVersion,
    findings: orderFindings(findings),
    counts: countsOf(findings),
  };
}
