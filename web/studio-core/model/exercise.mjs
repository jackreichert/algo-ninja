import {
  EXERCISE_KEYS,
  REQUIREMENT_KEYS,
  RUBRIC_KEYS,
  RULE_KEYS,
  SCENARIO_KEYS,
} from "../schemas/exercise.mjs";
import {
  SUPPORTED_EXERCISE_VERSIONS,
  SUPPORTED_RUBRIC_VERSIONS,
  SUPPORTED_SCENARIO_VERSIONS,
} from "../schemas/versions.mjs";
import { componentType } from "./registry.mjs";
import {
  checkSlug,
  findUnsafe,
  isFiniteNumber,
  isPlainObject,
  issue,
  malformed,
  missingKey,
  nonEmptyString,
  supportedVersion,
  unknownKeys,
} from "./safety.mjs";

const EXERCISE_KEY_SET = new Set(EXERCISE_KEYS);
const REQUIREMENT_KEY_SET = new Set(REQUIREMENT_KEYS);
const RUBRIC_KEY_SET = new Set(RUBRIC_KEYS);
const RULE_KEY_SET = new Set([...RULE_KEYS, "hints"]);
const SCENARIO_KEY_SET = new Set(SCENARIO_KEYS);
const PREDICATE_NAME = /^[a-z][A-Za-z0-9]{0,63}$/;
const PARAM_NAME = /^[A-Za-z][A-Za-z0-9]{0,63}$/;
const PARAM_DEPTH = 8;
const UNSAFE_PARAM_NAMES = new Set(["__proto__", "constructor", "prototype"]);

function versionError(path, value, supported, what) {
  return issue(
    "unknown-version",
    path,
    `${what} ${JSON.stringify(value)} is not supported. Supported versions: ${supported.join(", ")}.`,
  );
}

function rejectUnsafe(input) {
  const errors = [];
  findUnsafe(input, "", errors, 0);
  if (!errors.length) return null;
  return malformed(errors);
}

function checkParams(value, path, errors, depth) {
  if (depth > PARAM_DEPTH) {
    errors.push(issue("malformed", path, "Rubric parameters are nested too deeply."));
    return;
  }
  if (typeof value === "string" || typeof value === "boolean" || value === null) return;
  if (typeof value === "number") {
    if (!isFiniteNumber(value)) {
      errors.push(issue("property-type", path, "Rubric parameters must be finite numbers."));
    }
    return;
  }
  if (Array.isArray(value)) {
    for (let index = 0; index < value.length; index += 1) {
      checkParams(value[index], `${path}[${index}]`, errors, depth + 1);
    }
    return;
  }
  if (!isPlainObject(value)) {
    errors.push(issue("malformed", path, "Rubric parameters must be JSON values."));
    return;
  }
  for (const key of Object.getOwnPropertyNames(value)) {
    const keyPath = path ? `${path}.${key}` : key;
    if (UNSAFE_PARAM_NAMES.has(key) || !PARAM_NAME.test(key)) {
      errors.push(issue("unsafe-key", keyPath, `Parameter name "${key}" is not allowed.`));
      continue;
    }
    checkParams(value[key], keyPath, errors, depth + 1);
  }
}

function copyParams(value) {
  if (Array.isArray(value)) return value.map(copyParams);
  if (isPlainObject(value)) {
    const copy = {};
    for (const key of Object.keys(value)) copy[key] = copyParams(value[key]);
    return copy;
  }
  return value;
}

export function parseExercise(input) {
  const unsafe = rejectUnsafe(input);
  if (unsafe) return unsafe;
  const errors = [];
  if (!isPlainObject(input)) {
    return malformed([issue("malformed", "", "An exercise must be a JSON object.")]);
  }
  unknownKeys(input, EXERCISE_KEY_SET, "", errors);
  checkSlug(input.id, "id", errors, "Exercise id");
  if (!supportedVersion(input.exerciseVersion, SUPPORTED_EXERCISE_VERSIONS)) {
    errors.push(versionError("exerciseVersion", input.exerciseVersion, SUPPORTED_EXERCISE_VERSIONS, "Exercise version"));
  }
  nonEmptyString(input.title, "title", errors, "Exercise title must be a non-empty string.");
  const allowedTypes = [];
  const seenTypes = new Set();
  if (!Array.isArray(input.allowedTypes) || input.allowedTypes.length === 0) {
    errors.push(issue("malformed", "allowedTypes", "An exercise must allow at least one component type."));
  } else {
    for (let index = 0; index < input.allowedTypes.length; index += 1) {
      const typeKey = input.allowedTypes[index];
      const path = `allowedTypes[${index}]`;
      if (!componentType(typeKey)) {
        errors.push(issue("unknown-type", path, `Type ${JSON.stringify(typeKey)} is not in the component registry.`));
        continue;
      }
      if (seenTypes.has(typeKey)) {
        errors.push(issue("duplicate-id", path, `Type "${typeKey}" is listed more than once.`));
        continue;
      }
      seenTypes.add(typeKey);
      allowedTypes.push(typeKey);
    }
  }
  const requirements = [];
  const seenRequirements = new Set();
  if (!Array.isArray(input.requirements)) {
    errors.push(issue("malformed", "requirements", "Requirements must be an array."));
  } else {
    for (let index = 0; index < input.requirements.length; index += 1) {
      const requirement = input.requirements[index];
      const path = `requirements[${index}]`;
      if (!isPlainObject(requirement)) {
        errors.push(issue("malformed", path, "Requirement must be an object."));
        continue;
      }
      unknownKeys(requirement, REQUIREMENT_KEY_SET, path, errors);
      const idOk = checkSlug(requirement.id, `${path}.id`, errors, "Requirement id");
      if (idOk && seenRequirements.has(requirement.id)) {
        errors.push(issue("duplicate-id", `${path}.id`, `Requirement "${requirement.id}" is already used.`));
      }
      if (idOk) seenRequirements.add(requirement.id);
      const textOk = nonEmptyString(requirement.text, `${path}.text`, errors, "Requirement text must be a non-empty string.");
      if (idOk && textOk) requirements.push({ id: requirement.id, text: requirement.text });
    }
  }
  if (errors.length) return malformed(errors);
  return {
    ok: true,
    status: "valid",
    exercise: {
      id: input.id,
      exerciseVersion: input.exerciseVersion,
      title: input.title,
      allowedTypes,
      requirements,
    },
  };
}

export function parseRubric(input) {
  const unsafe = rejectUnsafe(input);
  if (unsafe) return unsafe;
  const errors = [];
  if (!isPlainObject(input)) {
    return malformed([issue("malformed", "", "A rubric must be a JSON object.")]);
  }
  unknownKeys(input, RUBRIC_KEY_SET, "", errors);
  if (!Object.hasOwn(input, "rubricVersion")) {
    errors.push(issue("unknown-version", "rubricVersion", "Rubric version is missing."));
  } else if (!supportedVersion(input.rubricVersion, SUPPORTED_RUBRIC_VERSIONS)) {
    errors.push(versionError("rubricVersion", input.rubricVersion, SUPPORTED_RUBRIC_VERSIONS, "Rubric version"));
  }
  checkSlug(input.exerciseId, "exerciseId", errors, "Exercise id");
  const rules = [];
  const seenRules = new Set();
  if (!Array.isArray(input.rules)) {
    errors.push(issue("malformed", "rules", "Rubric rules must be an array."));
  } else {
    for (let index = 0; index < input.rules.length; index += 1) {
      const rule = input.rules[index];
      const path = `rules[${index}]`;
      if (!isPlainObject(rule)) {
        errors.push(issue("malformed", path, "A rubric rule must be an object."));
        continue;
      }
      unknownKeys(rule, RULE_KEY_SET, path, errors);
      for (const key of RULE_KEYS) missingKey(rule, key, path, errors, `Rule needs ${key}.`);
      const idOk = checkSlug(rule.id, `${path}.id`, errors, "Rule id");
      if (idOk && seenRules.has(rule.id)) {
        errors.push(issue("duplicate-id", `${path}.id`, `Rule "${rule.id}" is already used.`));
      }
      if (idOk) seenRules.add(rule.id);
      nonEmptyString(rule.requirement, `${path}.requirement`, errors, "Rule requirement must be a non-empty string.");
      // Names only. The evaluator owns the predicate registry and must not run contributor text.
      if (typeof rule.predicate !== "string" || UNSAFE_PARAM_NAMES.has(rule.predicate) || !PREDICATE_NAME.test(rule.predicate)) {
        errors.push(issue("malformed", `${path}.predicate`, "Predicate must be a name, not an expression."));
      }
      if (!isPlainObject(rule.params)) {
        errors.push(issue("malformed", `${path}.params`, "Rule params must be an object."));
      } else {
        checkParams(rule.params, `${path}.params`, errors, 0);
      }
      if (Object.hasOwn(rule, "hints")) {
        const hints = rule.hints;
        if (!Array.isArray(hints) || hints.length !== 2 ||
            hints.some(text => typeof text !== "string" || !text.trim() || text.length > 240) ||
            hints[0].trim() === hints[1].trim()) {
          errors.push(issue("malformed", `${path}.hints`, "Provide two distinct hints of at most 240 characters each."));
        }
      }
      nonEmptyString(rule.onMissing, `${path}.onMissing`, errors, "Rule onMissing must be a non-empty string.");
      if (errors.length) continue;
      rules.push({
        id: rule.id,
        requirement: rule.requirement,
        predicate: rule.predicate,
        params: copyParams(rule.params),
        onMissing: rule.onMissing,
        ...(rule.hints ? {hints: [...rule.hints]} : {}),
      });
    }
  }
  if (errors.length) return malformed(errors);
  return {
    ok: true,
    status: "valid",
    rubric: {
      rubricVersion: input.rubricVersion,
      exerciseId: input.exerciseId,
      rules,
    },
  };
}

export function parseScenario(input) {
  if (input === undefined || input === null) {
    return { ok: true, status: "valid", scenario: null };
  }
  const unsafe = rejectUnsafe(input);
  if (unsafe) return unsafe;
  const errors = [];
  if (!isPlainObject(input)) {
    return malformed([issue("malformed", "", "A scenario must be a JSON object.")]);
  }
  unknownKeys(input, SCENARIO_KEY_SET, "", errors);
  if (!supportedVersion(input.scenarioVersion, SUPPORTED_SCENARIO_VERSIONS)) {
    errors.push(versionError("scenarioVersion", input.scenarioVersion, SUPPORTED_SCENARIO_VERSIONS, "Scenario version"));
  }
  checkSlug(input.id, "id", errors, "Scenario id");
  checkSlug(input.exerciseId, "exerciseId", errors, "Exercise id");
  nonEmptyString(input.prompt, "prompt", errors, "Scenario prompt must be a non-empty string.");
  const questions = [];
  if (!Array.isArray(input.questions) || input.questions.length === 0) {
    errors.push(issue("malformed", "questions", "A scenario needs at least one question."));
  } else {
    for (let index = 0; index < input.questions.length; index += 1) {
      const question = input.questions[index];
      if (typeof question !== "string" || question.trim() === "") {
        errors.push(issue("malformed", `questions[${index}]`, "Each scenario question must be a non-empty string."));
        continue;
      }
      questions.push(question);
    }
  }
  if (errors.length) return malformed(errors);
  return {
    ok: true,
    status: "valid",
    scenario: {
      scenarioVersion: input.scenarioVersion,
      id: input.id,
      exerciseId: input.exerciseId,
      prompt: input.prompt,
      questions,
    },
  };
}
