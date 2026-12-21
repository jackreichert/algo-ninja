export const EXERCISE_KEYS = Object.freeze([
  "id",
  "exerciseVersion",
  "title",
  "allowedTypes",
  "requirements",
]);

export const REQUIREMENT_KEYS = Object.freeze(["id", "text"]);

export const RUBRIC_KEYS = Object.freeze(["rubricVersion", "exerciseId", "rules"]);
export const RULE_KEYS = Object.freeze([
  "id",
  "requirement",
  "predicate",
  "params",
  "onMissing",
]);

export const SCENARIO_KEYS = Object.freeze([
  "scenarioVersion",
  "id",
  "exerciseId",
  "prompt",
  "questions",
]);

export const COMPONENT_GROUPS = Object.freeze([
  "entry",
  "processing",
  "storage",
  "delivery",
]);
