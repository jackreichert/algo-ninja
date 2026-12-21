// Predicate names select the reviewed registry. Contributor files are parsed as JSON only.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

import { evaluate, FINDING_STATUSES } from "../../studio-core/evaluation/index.mjs";
import { normalizeGraph } from "../../studio-core/evaluation/graph.mjs";
import { validatePredicate } from "../../studio-core/evaluation/predicates.mjs";
import { parseExercise, parseRubric } from "../../studio-core/model/exercise.mjs";
import { componentType } from "../../studio-core/model/registry.mjs";
import { findUnsafe, isPlainObject } from "../../studio-core/model/safety.mjs";
import { readStress } from "../../studio-core/scenarios/stress.mjs";
import { assessCapacity } from "../../studio-core/scenarios/capacity.mjs";

const REQUIRED_FILES = ["exercise.json", "rubric.json", "reference-design.json"];
const STUDIO_FILES = [...REQUIRED_FILES, "scenarios.json", "stress.json"];
const INPUT_KEYS = new Set([
  "recipients",
  "windowSeconds",
  "providerRequestsPerSecond",
  "reservedRequestsPerSecond",
  "requestsPerRecipient",
  "queueDepth",
]);
const FIGURES = [
  "availablePerSecond",
  "demandRequests",
  "demandPerSecond",
  "attempts",
  "shortfall",
  "minimumSeconds",
  "planningMinutes",
];
const SCENARIO_KEYS = new Set(["exerciseId", "baseline", "units", "windowsSeconds", "alternative"]);
const CAPACITY_KEYS = new Set(["design", "inputs", "expected"]);
const STATUSES = new Set(FINDING_STATUSES);
const HEADING = /^(#{1,6})[ \t]+(.+?)[ \t]*$/;

const here = dirname(fileURLToPath(import.meta.url));
const defaultRoot = resolve(here, "../../..", "system-designs");

export function formatDiagnostic(error) {
  const at = error.path ? ` at ${error.path}` : "";
  return `${error.file}: rule ${error.rule}: ${error.code}${at}: ${error.message}`;
}

function push(ctx, diagnostic) {
  let message = diagnostic.message;
  if (diagnostic.code === "unknown-predicate" && !message.includes("Request that name")) {
    message = `${message} Request that name for review instead of adding executable code.`;
  }
  ctx.errors.push({ ...diagnostic, message });
}

function readText(file) {
  try {
    return readFileSync(file, "utf8");
  } catch {
    return null;
  }
}

function readJson(file) {
  const text = readText(file);
  if (text === null) return { ok: false, reason: "missing" };
  try {
    return { ok: true, value: JSON.parse(text), text };
  } catch (error) {
    return { ok: false, reason: "json", detail: error.message };
  }
}

function rejectUnsafe(ctx, file, value) {
  const errors = [];
  findUnsafe(value, "", errors, 0);
  if (!errors.length) return false;
  for (const error of errors) {
    push(ctx, { file, rule: "unsafe-key", code: error.code, path: error.path, message: error.message });
  }
  return true;
}

function markdownSection(source, title) {
  const lines = source.replace(/\r\n/g, "\n").split("\n");
  const wanted = title.trim().toLowerCase();
  let start = -1;
  let level = 0;
  let fenced = false;
  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index];
    if (line.startsWith("```")) {
      fenced = !fenced;
      continue;
    }
    if (fenced) continue;
    const match = HEADING.exec(line);
    if (!match) continue;
    const headingLevel = match[1].length;
    const heading = match[2].trim().toLowerCase();
    if (start < 0) {
      if (heading === wanted) {
        start = index;
        level = headingLevel;
      }
      continue;
    }
    if (headingLevel <= level) {
      return {
        text: lines.slice(start, index).join("\n").trim(),
        body: lines.slice(start + 1, index).join("\n").trim(),
        bounded: true,
      };
    }
  }
  if (start < 0) return null;
  return {
    text: lines.slice(start).join("\n").trim(),
    body: lines.slice(start + 1).join("\n").trim(),
    bounded: false,
  };
}

function leaksInto(question, section) {
  if (!section || section.text.length < 24) return false;
  return question.includes(section.text);
}

function checkClarification(ctx, slug, questionText, answersText, interactive) {
  const questionFile = `${slug}/question.md`;
  const answersFile = `${slug}/answers.md`;
  const questions = markdownSection(questionText, "Clarifying questions");
  const round = markdownSection(questionText, "Decision round");
  const clarified = markdownSection(answersText, "Clarifying answers");
  const review = markdownSection(answersText, "Decision review");
  if (!questions || !questions.bounded || questions.body === "") {
    push(ctx, {
      file: questionFile,
      rule: "clarification-boundary",
      code: "clarification-boundary",
      path: "Clarifying questions",
      message: "Clarifying questions must be a non-empty section that ends at the next heading.",
    });
  }
  if (!round || round.body === "") {
    push(ctx, {
      file: questionFile,
      rule: "clarification-boundary",
      code: "clarification-boundary",
      path: "Decision round",
      message: "The decision round must stay outside the clarifying questions.",
    });
  }
  if (!clarified || !clarified.bounded || clarified.body === "") {
    push(ctx, {
      file: answersFile,
      rule: "clarification-boundary",
      code: "clarification-boundary",
      path: "Clarifying answers",
      message: "Clarifying answers must be a non-empty section that ends at the next heading.",
    });
  }
  if (leaksInto(questionText, clarified) || leaksInto(questionText, review)) {
    push(ctx, {
      file: questionFile,
      rule: "opening-view",
      code: "opening-view",
      path: "",
      message: "The opening question includes clarifying answers or the worked review.",
    });
  }
  if (!interactive) return;
  const hidden = ["reference-design.json", "fixtures"];
  for (const name of hidden) {
    if (questionText.includes(name)) {
      push(ctx, {
        file: questionFile,
        rule: "opening-view",
        code: "opening-view",
        path: name,
        message: "The opening question must not point at reference or fixture files.",
      });
    }
  }
}

function missingBundle(ctx, slug, dir) {
  const missing = [];
  for (const name of REQUIRED_FILES) {
    if (!existsSync(join(dir, name))) missing.push(name);
  }
  if (!existsSync(join(dir, "fixtures"))) missing.push("fixtures/");
  else if (!existsSync(join(dir, "fixtures", "outcomes.json"))) missing.push("fixtures/outcomes.json");
  if (!existsSync(join(dir, "question.md"))) missing.push("question.md");
  if (!existsSync(join(dir, "answers.md"))) missing.push("answers.md");
  if (!missing.length) return false;
  const named = missing[0] === "fixtures/" ? "fixtures" : missing[0];
  push(ctx, {
    file: `${slug}/${named}`,
    rule: missing.includes("reference-design.json") ? "reference-design" : "partial-bundle",
    code: "partial-bundle",
    path: missing.join(", "),
    message: `Interactive files are optional, but this case is only partial. Missing ${missing.join(", ")}.`,
  });
  return true;
}

function ruleFromRubric(raw, error) {
  const match = /^rules\[(\d+)\]/.exec(error.path || "");
  if (match && Array.isArray(raw.rules)) {
    const rule = raw.rules[Number(match[1])];
    if (rule && typeof rule.id === "string" && rule.id !== "") return rule.id;
  }
  if (error.path === "rubricVersion") return "rubricVersion";
  if (error.path === "exerciseId") return "exerciseId";
  return "rubric";
}

function ruleFromGraph(raw, error) {
  const edgeMatch = /^edges\[(\d+)\]/.exec(error.path || "");
  if (edgeMatch && Array.isArray(raw.edges)) {
    const edge = raw.edges[Number(edgeMatch[1])];
    if (edge && typeof edge.id === "string" && edge.id !== "") return edge.id;
  }
  const nodeMatch = /^nodes\[(\d+)\]/.exec(error.path || "");
  if (nodeMatch && Array.isArray(raw.nodes)) {
    const node = raw.nodes[Number(nodeMatch[1])];
    if (node && typeof node.id === "string" && node.id !== "") return node.id;
  }
  if (error.code === "operation") return "operation";
  if (error.path === "exerciseId" || error.code === "exercise-mismatch") return "exerciseId";
  if (error.path === "exerciseVersion" || error.code === "unknown-version") return "exerciseVersion";
  return error.code || "graph";
}

function pushIssues(ctx, file, errors, ruleOf) {
  for (const error of errors) {
    push(ctx, {
      file,
      rule: ruleOf(error),
      code: error.code,
      path: error.path,
      message: error.message,
    });
  }
}

function checkAllowedTypes(ctx, file, raw, allowed) {
  if (!Array.isArray(raw.nodes)) return;
  for (let index = 0; index < raw.nodes.length; index += 1) {
    const node = raw.nodes[index];
    if (!isPlainObject(node) || typeof node.type !== "string") continue;
    if (!componentType(node.type) || allowed.has(node.type)) continue;
    push(ctx, {
      file,
      rule: typeof node.id === "string" && node.id !== "" ? node.id : "allowed-type",
      code: "unknown-type",
      path: `nodes[${index}].type`,
      message: `Type "${node.type}" is not in exercise allowedTypes.`,
    });
  }
}

function sameValue(left, right) {
  if (Object.is(left, right)) return true;
  if (typeof left !== "object" || typeof right !== "object" || left === null || right === null) return false;
  if (Array.isArray(left) || Array.isArray(right)) {
    if (!Array.isArray(left) || !Array.isArray(right) || left.length !== right.length) return false;
    return left.every((item, index) => sameValue(item, right[index]));
  }
  const leftKeys = Object.keys(left).sort();
  const rightKeys = Object.keys(right).sort();
  if (leftKeys.length !== rightKeys.length) return false;
  return leftKeys.every((key, index) => key === rightKeys[index] && sameValue(left[key], right[key]));
}

function checkScenario(ctx, slug, exerciseId, value) {
  const file = `${slug}/scenarios.json`;
  if (rejectUnsafe(ctx, file, value) || !isPlainObject(value)) {
    if (isPlainObject(value)) return;
    push(ctx, { file, rule: "units", code: "malformed", path: "", message: "A scenario file must be a JSON object." });
    return;
  }
  for (const key of Object.keys(value)) {
    if (SCENARIO_KEYS.has(key)) continue;
    push(ctx, { file, rule: "units", code: "unknown-key", path: key, message: `Key "${key}" is not part of scenarios.json.` });
  }
  if (value.exerciseId !== exerciseId) {
    push(ctx, {
      file,
      rule: "exerciseId",
      code: "exercise-mismatch",
      path: "exerciseId",
      message: `Scenario exercise "${String(value.exerciseId)}" does not match "${exerciseId}".`,
    });
  }
  const assessed = assessCapacity(value.baseline);
  if (!assessed.ok || assessed.status === "pending") {
    const errors = assessed.errors ?? [{ path: "baseline", message: "Scenario baseline must include every reviewed input." }];
    for (const error of errors) {
      push(ctx, {
        file,
        rule: error.path || "baseline",
        code: "invalid-unit",
        path: error.path ? `baseline.${error.path}` : "baseline",
        message: error.message,
      });
    }
    return;
  }
  if (!isPlainObject(value.units)) {
    push(ctx, { file, rule: "units", code: "invalid-unit", path: "units", message: "Scenario units must be an object." });
  } else {
    const keys = new Set([...Object.keys(value.units), ...Object.keys(assessed.units)]);
    for (const key of keys) {
      if (value.units[key] === assessed.units[key]) continue;
      push(ctx, {
        file,
        rule: key,
        code: "invalid-unit",
        path: `units.${key}`,
        message: `Unit for "${key}" must be ${JSON.stringify(assessed.units[key])}.`,
      });
    }
  }
  if (!Array.isArray(value.windowsSeconds) || value.windowsSeconds.length === 0) {
    push(ctx, {
      file,
      rule: "windowSeconds",
      code: "invalid-unit",
      path: "windowsSeconds",
      message: "windowsSeconds must list at least one positive window.",
    });
  } else {
    for (let index = 0; index < value.windowsSeconds.length; index += 1) {
      const windowSeconds = value.windowsSeconds[index];
      const trial = assessCapacity({ ...value.baseline, windowSeconds });
      if (!trial.ok || trial.status === "pending") {
        push(ctx, {
          file,
          rule: "windowSeconds",
          code: "invalid-unit",
          path: `windowsSeconds[${index}]`,
          message: "Each window must be a positive number of seconds.",
        });
      }
    }
  }
  if (!isPlainObject(value.alternative) || Object.keys(value.alternative).length === 0) {
    push(ctx, {
      file,
      rule: "alternative",
      code: "malformed",
      path: "alternative",
      message: "Scenarios need one supported alternative.",
    });
    return;
  }
  for (const key of Object.keys(value.alternative)) {
    if (INPUT_KEYS.has(key)) continue;
    push(ctx, {
      file,
      rule: key,
      code: "invalid-unit",
      path: `alternative.${key}`,
      message: `Alternative input "${key}" is not a reviewed capacity input.`,
    });
  }
  const alternative = assessCapacity({ ...value.baseline, ...value.alternative });
  if (!alternative.ok || alternative.status === "pending") {
    push(ctx, {
      file,
      rule: "alternative",
      code: "invalid-unit",
      path: "alternative",
      message: "The supported alternative must use the same units as the baseline.",
    });
  }
}

function routingSignature(graph) {
  const types = new Map(graph.nodes.map((node) => [node.id, node.type]));
  return graph.edges
    .map((edge) => `${types.get(edge.from)}>${edge.operation}>${types.get(edge.to)}:${edge.traffic ?? ""}`)
    .sort()
    .join("\n");
}

function loadGraph(ctx, file, raw, exercise) {
  if (rejectUnsafe(ctx, file, raw)) return null;
  if (raw.exerciseId !== exercise.id) {
    push(ctx, {
      file,
      rule: "exerciseId",
      code: "exercise-mismatch",
      path: "exerciseId",
      message: `Graph exercise "${String(raw.exerciseId)}" does not match "${exercise.id}".`,
    });
  }
  if (raw.exerciseVersion !== exercise.exerciseVersion) {
    push(ctx, {
      file,
      rule: "exerciseVersion",
      code: "unknown-version",
      path: "exerciseVersion",
      message: `Graph version ${JSON.stringify(raw.exerciseVersion)} does not match exercise version ${exercise.exerciseVersion}.`,
    });
  }
  checkAllowedTypes(ctx, file, raw, new Set(exercise.allowedTypes));
  const normalized = normalizeGraph(raw);
  if (!normalized.ok) {
    pushIssues(ctx, file, normalized.errors, (error) => ruleFromGraph(raw, error));
    return null;
  }
  return normalized.graph;
}

function readStatusMap(ctx, file, key, value, ruleIds) {
  if (!isPlainObject(value)) {
    push(ctx, {
      file,
      rule: "expected-finding",
      code: "expected-finding",
      path: key,
      message: `Expected findings for "${key}" must be an object of rule ids.`,
    });
    return null;
  }
  const map = {};
  let ok = true;
  for (const ruleId of Object.keys(value)) {
    if (!ruleIds.has(ruleId)) {
      ok = false;
      push(ctx, {
        file,
        rule: ruleId,
        code: "expected-finding",
        path: `${key}.${ruleId}`,
        message: `Rule "${ruleId}" is not in the rubric.`,
      });
      continue;
    }
    if (!STATUSES.has(value[ruleId])) {
      ok = false;
      push(ctx, {
        file,
        rule: ruleId,
        code: "expected-finding",
        path: `${key}.${ruleId}`,
        message: `Finding ${JSON.stringify(value[ruleId])} is not a reviewed status.`,
      });
      continue;
    }
    map[ruleId] = value[ruleId];
  }
  for (const ruleId of ruleIds) {
    if (Object.hasOwn(map, ruleId)) continue;
    ok = false;
    push(ctx, {
      file,
      rule: ruleId,
      code: "expected-finding",
      path: key,
      message: `Expected finding for "${ruleId}" is missing from ${key}.`,
    });
  }
  return ok ? map : null;
}

function checkCapacity(ctx, file, value) {
  if (rejectUnsafe(ctx, file, value) || !isPlainObject(value)) return;
  for (const key of Object.keys(value)) {
    if (CAPACITY_KEYS.has(key)) continue;
    push(ctx, { file, rule: "units", code: "unknown-key", path: key, message: `Key "${key}" is not part of a capacity fixture.` });
  }
  if (Object.hasOwn(value, "design") && (typeof value.design !== "string" || value.design.trim() === "")) {
    push(ctx, { file, rule: "design", code: "malformed", path: "design", message: "Capacity design must be a non-empty name." });
  }
  const assessed = assessCapacity(value.inputs);
  if (!assessed.ok || assessed.status === "pending") {
    const errors = assessed.errors ?? [{ path: "inputs", message: "Capacity inputs are incomplete." }];
    for (const error of errors) {
      push(ctx, {
        file,
        rule: error.path || "units",
        code: "invalid-unit",
        path: error.path || "inputs",
        message: error.message,
      });
    }
    return;
  }
  if (!isPlainObject(value.expected)) {
    push(ctx, { file, rule: "expected-finding", code: "expected-finding", path: "expected", message: "Capacity expected findings must be an object." });
    return;
  }
  if (value.expected.scenarioStatus !== assessed.status) {
    push(ctx, {
      file,
      rule: "scenarioStatus",
      code: "expected-finding",
      path: "expected.scenarioStatus",
      message: `Expected ${JSON.stringify(value.expected.scenarioStatus)} but the capacity check returned ${JSON.stringify(assessed.status)}.`,
    });
  }
  for (const key of FIGURES) {
    if (!Object.hasOwn(value.expected, key)) {
      push(ctx, {
        file,
        rule: key,
        code: "expected-finding",
        path: `expected.${key}`,
        message: `Expected capacity finding "${key}" is missing.`,
      });
      continue;
    }
    if (sameValue(value.expected[key], assessed[key])) continue;
    push(ctx, {
      file,
      rule: key,
      code: "expected-finding",
      path: `expected.${key}`,
      message: `Expected ${JSON.stringify(value.expected[key])} for ${key} but the capacity check returned ${JSON.stringify(assessed[key])}.`,
    });
  }
}

function compareFindings(ctx, outcomesFile, key, graphFile, raw, rubric, expected) {
  const result = evaluate(raw, rubric);
  if (!result.ok) {
    pushIssues(ctx, graphFile, result.errors, (error) => ruleFromGraph(raw, error));
    return null;
  }
  const actual = Object.fromEntries(result.findings.map((finding) => [finding.ruleId, finding.status]));
  let matched = true;
  for (const ruleId of Object.keys(expected)) {
    if (actual[ruleId] === expected[ruleId]) continue;
    matched = false;
    push(ctx, {
      file: outcomesFile,
      rule: ruleId,
      code: "expected-finding",
      path: `${key}.${ruleId}`,
      message: `Expected ${JSON.stringify(expected[ruleId])} for ${key} but evaluation returned ${JSON.stringify(actual[ruleId])}.`,
    });
  }
  return matched ? actual : null;
}

function checkHighlights(ctx, file, highlights, graphs, ruleIds) {
  if (!isPlainObject(highlights)) {
    push(ctx, { file, rule: "highlights", code: "malformed", path: "highlights", message: "Highlights must be an object." });
    return;
  }
  for (const [name, value] of Object.entries(highlights)) {
    if (!isPlainObject(value) || typeof value.ruleId !== "string" || typeof value.edge !== "string") {
      push(ctx, {
        file,
        rule: name,
        code: "expected-finding",
        path: `highlights.${name}`,
        message: "A highlight needs a rubric rule id and an edge id.",
      });
      continue;
    }
    if (!ruleIds.has(value.ruleId)) {
      push(ctx, {
        file,
        rule: value.ruleId,
        code: "expected-finding",
        path: `highlights.${name}.ruleId`,
        message: `Highlight rule "${value.ruleId}" is not in the rubric.`,
      });
    }
    const graph = graphs.get(name);
    const edgeIds = new Set(Array.isArray(graph?.edges) ? graph.edges.map((edge) => edge.id) : []);
    if (!graph || !edgeIds.has(value.edge)) {
      push(ctx, {
        file,
        rule: value.ruleId,
        code: "expected-finding",
        path: `highlights.${name}.edge`,
        message: `Highlight edge "${value.edge}" is not on fixture ${name}.`,
      });
    }
  }
}

function checkFixtures(ctx, slug, dir, exercise, rubricRaw, ruleIds) {
  const fixtureDir = join(dir, "fixtures");
  const outcomesPath = join(fixtureDir, "outcomes.json");
  const outcomesFile = `${slug}/fixtures/outcomes.json`;
  const loaded = readJson(outcomesPath);
  if (!loaded.ok || rejectUnsafe(ctx, outcomesFile, loaded.value) || !isPlainObject(loaded.value)) {
    if (loaded.ok && !isPlainObject(loaded.value)) {
      push(ctx, { file: outcomesFile, rule: "expected-finding", code: "malformed", path: "", message: "outcomes.json must be a JSON object." });
    } else if (!loaded.ok && loaded.reason === "json") {
      push(ctx, { file: outcomesFile, rule: "expected-finding", code: "malformed", path: "", message: `outcomes.json is not valid JSON (${loaded.detail}).` });
    }
    return;
  }
  const names = readdirSync(fixtureDir).filter((name) => name.endsWith(".json") && name !== "outcomes.json").sort();
  const graphs = new Map();
  const capacity = [];
  for (const name of names) {
    const file = `${slug}/fixtures/${name}`;
    const parsed = readJson(join(fixtureDir, name));
    if (!parsed.ok) {
      push(ctx, { file, rule: "fixtures", code: "malformed", path: "", message: `${name} is not valid JSON (${parsed.detail ?? "missing"}).` });
      continue;
    }
    if (isPlainObject(parsed.value) && Array.isArray(parsed.value.nodes) && Array.isArray(parsed.value.edges)) {
      graphs.set(name.slice(0, -".json".length), parsed.value);
      continue;
    }
    if (isPlainObject(parsed.value) && isPlainObject(parsed.value.inputs) && isPlainObject(parsed.value.expected)) {
      capacity.push([file, parsed.value]);
      continue;
    }
    push(ctx, { file, rule: "fixtures", code: "malformed", path: "", message: `${name} is neither a design graph nor a capacity fixture.` });
  }
  for (const [file, value] of capacity) checkCapacity(ctx, file, value);

  const referenceExpected = readStatusMap(ctx, outcomesFile, "reference", loaded.value.reference, ruleIds);
  for (const key of Object.keys(loaded.value)) {
    if (key === "reference" || key === "highlights") continue;
    if (!graphs.has(key)) {
      push(ctx, {
        file: outcomesFile,
        rule: "expected-finding",
        code: "expected-finding",
        path: key,
        message: `Expected findings "${key}" do not match a fixture graph.`,
      });
    }
  }
  for (const key of graphs.keys()) {
    if (isPlainObject(loaded.value[key])) continue;
    push(ctx, {
      file: `${slug}/fixtures/${key}.json`,
      rule: "expected-finding",
      code: "expected-finding",
      path: key,
      message: `Fixture "${key}" needs expected findings in outcomes.json.`,
    });
  }
  if (loaded.value.highlights !== undefined) checkHighlights(ctx, outcomesFile, loaded.value.highlights, graphs, ruleIds);

  const referencePath = join(dir, "reference-design.json");
  const referenceFile = `${slug}/reference-design.json`;
  const referenceJson = readJson(referencePath);
  let referenceGraph = null;
  let referenceActual = null;
  if (referenceJson.ok && isPlainObject(referenceJson.value)) {
    if (questionContains(ctx, slug, referenceJson.text)) {
      push(ctx, {
        file: `${slug}/question.md`,
        rule: "opening-view",
        code: "opening-view",
        path: "reference-design.json",
        message: "Reference material is in the opening question.",
      });
    }
    referenceGraph = loadGraph(ctx, referenceFile, referenceJson.value, exercise);
    if (referenceGraph && referenceExpected) {
      referenceActual = compareFindings(ctx, outcomesFile, "reference", referenceFile, referenceJson.value, rubricRaw, referenceExpected);
      if (referenceActual && Object.values(referenceActual).some((status) => status === "Gap" || status === "Needs detail")) {
        push(ctx, {
          file: referenceFile,
          rule: "reference-design",
          code: "reference-design",
          path: "",
          message: "The reference design must not leave a Gap or Needs detail finding.",
        });
        referenceActual = null;
      }
    }
  }

  let alternatives = 0;
  let failures = 0;
  const referenceSignature = referenceGraph ? routingSignature(referenceGraph) : null;
  for (const [key, raw] of graphs) {
    const file = `${slug}/fixtures/${key}.json`;
    const text = readText(join(fixtureDir, `${key}.json`));
    if (text && questionContains(ctx, slug, text)) {
      push(ctx, {
        file: `${slug}/question.md`,
        rule: "opening-view",
        code: "opening-view",
        path: file,
        message: "A CI fixture is in the opening question.",
      });
    }
    const graph = loadGraph(ctx, file, raw, exercise);
    const expected = isPlainObject(loaded.value[key]) ? readStatusMap(ctx, outcomesFile, key, loaded.value[key], ruleIds) : null;
    if (!graph || !expected) continue;
    const actual = compareFindings(ctx, outcomesFile, key, file, raw, rubricRaw, expected);
    if (!actual || !referenceActual || referenceSignature === null) continue;
    const failed = Object.values(actual).some((status) => status === "Gap" || status === "Needs detail");
    if (failed) failures += 1;
    else if (sameValue(actual, referenceActual) && routingSignature(graph) !== referenceSignature) alternatives += 1;
  }
  if (referenceActual && alternatives < 1) {
    push(ctx, {
      file: `${slug}/fixtures`,
      rule: "alternative-design",
      code: "alternative-design",
      path: "",
      message: "Add at least one valid design whose routing differs from the reference and whose findings match it.",
    });
  }
  if (referenceActual && failures < 1) {
    push(ctx, {
      file: `${slug}/fixtures`,
      rule: "failure-fixture",
      code: "failure-fixture",
      path: "",
      message: "Add at least one fixture that fails a requirement with Gap or Needs detail, and record that finding.",
    });
  }
}

const questionTextCache = new Map();

function questionText(ctx, slug) {
  const key = `${ctx.root}/${slug}`;
  if (questionTextCache.has(key)) return questionTextCache.get(key);
  const text = readText(join(ctx.root, slug, "question.md")) ?? "";
  questionTextCache.set(key, text);
  return text;
}

function questionContains(ctx, slug, text) {
  const question = questionText(ctx, slug);
  return text.trim().length >= 24 && question.includes(text.trim());
}

function checkExercise(ctx, slug, dir, seenIds) {
  const exerciseFile = `${slug}/exercise.json`;
  const loaded = readJson(join(dir, "exercise.json"));
  if (!loaded.ok) {
    push(ctx, {
      file: exerciseFile,
      rule: "exercise",
      code: "malformed",
      path: "",
      message: loaded.reason === "json" ? `exercise.json is not valid JSON (${loaded.detail}).` : "exercise.json is missing.",
    });
    return;
  }
  if (rejectUnsafe(ctx, exerciseFile, loaded.value)) return;
  const parsed = parseExercise(loaded.value);
  if (!parsed.ok) {
    pushIssues(ctx, exerciseFile, parsed.errors, (error) => {
      if (error.path === "exerciseVersion") return "exerciseVersion";
      if (error.code === "duplicate-id") return "duplicate-id";
      if (error.code === "unknown-type" || (error.path || "").startsWith("allowedTypes")) return "allowed-type";
      return error.path || "exercise";
    });
    return;
  }
  const previous = seenIds.get(parsed.exercise.id);
  if (previous) {
    push(ctx, {
      file: exerciseFile,
      rule: parsed.exercise.id,
      code: "duplicate-id",
      path: "id",
      message: `Exercise id "${parsed.exercise.id}" is already used by ${previous}.`,
    });
  } else {
    seenIds.set(parsed.exercise.id, exerciseFile);
  }

  const rubricFile = `${slug}/rubric.json`;
  const rubricLoaded = readJson(join(dir, "rubric.json"));
  if (!rubricLoaded.ok || !isPlainObject(rubricLoaded.value)) {
    push(ctx, {
      file: rubricFile,
      rule: "rubric",
      code: "malformed",
      path: "",
      message: rubricLoaded.ok ? "A rubric must be a JSON object." : `rubric.json is not valid JSON (${rubricLoaded.detail ?? "missing"}).`,
    });
    return;
  }
  if (rejectUnsafe(ctx, rubricFile, rubricLoaded.value)) return;
  const rubric = parseRubric(rubricLoaded.value);
  if (!rubric.ok) {
    pushIssues(ctx, rubricFile, rubric.errors, (error) => ruleFromRubric(rubricLoaded.value, error));
    return;
  }
  if (rubric.rubric.exerciseId !== parsed.exercise.id) {
    push(ctx, {
      file: rubricFile,
      rule: "exerciseId",
      code: "exercise-mismatch",
      path: "exerciseId",
      message: `Rubric exercise "${rubric.rubric.exerciseId}" does not match "${parsed.exercise.id}".`,
    });
  }
  if (rubric.rubric.rules.length === 0) {
    push(ctx, { file: rubricFile, rule: "rules", code: "malformed", path: "rules", message: "A rubric needs at least one rule." });
    return;
  }
  const predicateErrors = [];
  for (let index = 0; index < rubric.rubric.rules.length; index += 1) {
    const rule = rubric.rubric.rules[index];
    validatePredicate(rule.predicate, rule.params, `rules[${index}]`, predicateErrors, 0);
  }
  if (predicateErrors.length) {
    pushIssues(ctx, rubricFile, predicateErrors, (error) => ruleFromRubric(rubricLoaded.value, error));
    return;
  }

  if (existsSync(join(dir, "stress.json"))) {
    const stress = readJson(join(dir, "stress.json"));
    try {
      readStress(stress.value, parsed.exercise.id);
    } catch {
      push(ctx, {
        file: `${slug}/stress.json`, rule: "stress", code: "malformed", path: "",
        message: "Check the exercise id, incident, question, resource and positive integer rates, units and duration.",
      });
    }
  }
  if (existsSync(join(dir, "scenarios.json"))) {
    const scenario = readJson(join(dir, "scenarios.json"));
    if (!scenario.ok) {
      push(ctx, {
        file: `${slug}/scenarios.json`,
        rule: "units",
        code: "malformed",
        path: "",
        message: `scenarios.json is not valid JSON (${scenario.detail ?? "missing"}).`,
      });
    } else {
      checkScenario(ctx, slug, parsed.exercise.id, scenario.value);
    }
  }
  checkFixtures(ctx, slug, dir, parsed.exercise, rubricLoaded.value, new Set(rubric.rubric.rules.map((rule) => rule.id)));
}

function checkCase(ctx, slug, seenIds) {
  const dir = join(ctx.root, slug);
  const questionPath = join(dir, "question.md");
  const answersPath = join(dir, "answers.md");
  const hasQuestion = existsSync(questionPath);
  const hasAnswers = existsSync(answersPath);
  const studio = STUDIO_FILES.some((name) => existsSync(join(dir, name))) || existsSync(join(dir, "fixtures"));
  if (!studio && !hasQuestion && !hasAnswers) return;
  if (!studio) {
    ctx.reader += 1;
    if (!hasQuestion || !hasAnswers) return;
    checkClarification(ctx, slug, readText(questionPath) ?? "", readText(answersPath) ?? "", false);
    return;
  }
  ctx.interactive += 1;
  if (hasQuestion && hasAnswers) {
    checkClarification(ctx, slug, readText(questionPath) ?? "", readText(answersPath) ?? "", true);
  }
  const partial = missingBundle(ctx, slug, dir);
  if (partial) {
    const exercisePath = join(dir, "exercise.json");
    if (existsSync(exercisePath)) {
      const loaded = readJson(exercisePath);
      if (!loaded.ok && loaded.reason === "json") {
        push(ctx, {
          file: `${slug}/exercise.json`,
          rule: "exercise",
          code: "malformed",
          path: "",
          message: `exercise.json is not valid JSON (${loaded.detail}).`,
        });
      }
    }
    return;
  }
  checkExercise(ctx, slug, dir, seenIds);
}

export function validateCourse(root) {
  questionTextCache.clear();
  const ctx = { root: resolve(root), errors: [], interactive: 0, reader: 0 };
  if (!existsSync(ctx.root) || !statSync(ctx.root).isDirectory()) {
    push(ctx, { file: ctx.root, rule: "course", code: "malformed", path: "", message: "The system-design course directory is missing." });
    return { ok: false, errors: ctx.errors, interactive: 0, reader: 0 };
  }
  const seenIds = new Map();
  const names = readdirSync(ctx.root, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && !entry.name.startsWith("."))
    .map((entry) => entry.name)
    .sort();
  for (const slug of names) checkCase(ctx, slug, seenIds);
  return { ok: ctx.errors.length === 0, errors: ctx.errors, interactive: ctx.interactive, reader: ctx.reader };
}

function main() {
  const root = process.argv[2] ? resolve(process.argv[2]) : defaultRoot;
  const result = validateCourse(root);
  if (!result.ok) {
    for (const error of result.errors) console.error(formatDiagnostic(error));
    process.exitCode = 1;
    return;
  }
  console.log(`interactive exercises: ${result.interactive}`);
  console.log(`reader cases: ${result.reader}`);
}

const invoked = process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href;
if (invoked) main();
