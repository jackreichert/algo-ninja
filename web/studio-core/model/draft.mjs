import {
  DRAFT_KEYS,
  EDGE_KEYS,
  EDGE_OPTIONAL_KEYS,
  GROUP_KEYS,
  NODE_KEYS,
  NOTE_KEYS,
  NOTE_OPTIONAL_KEYS,
  TRAFFIC_CLASSES,
  VIEW_KEYS,
  VIEWPORT_KEYS,
} from "../schemas/draft.mjs";
import { LIMITS } from "../schemas/limits.mjs";
import { SUPPORTED_EXERCISE_VERSIONS, SUPPORTED_SCHEMA_VERSIONS } from "../schemas/versions.mjs";
import { componentType, knownOperation, operationAllowed } from "./registry.mjs";
import {
  byteLength,
  checkNodeId,
  checkSlug,
  claimId,
  findUnsafe,
  isFiniteNumber,
  isPlainObject,
  isSafeIntegerAtLeast,
  issue,
  joinPath,
  malformed,
  missingKey,
  supportedVersion,
  unknownKeys,
} from "./safety.mjs";

const DRAFT_KEY_SET = new Set(DRAFT_KEYS);
const NODE_KEY_SET = new Set(NODE_KEYS);
const EDGE_KEY_SET = new Set([...EDGE_KEYS, ...EDGE_OPTIONAL_KEYS]);
const VIEW_KEY_SET = new Set(VIEW_KEYS);
const VIEWPORT_KEY_SET = new Set(VIEWPORT_KEYS);
const GROUP_KEY_SET = new Set(GROUP_KEYS);
const NOTE_KEY_SET = new Set([...NOTE_KEYS, ...NOTE_OPTIONAL_KEYS]);
const TRAFFIC = new Set(TRAFFIC_CLASSES);

function versionError(path, value, supported, what) {
  return issue(
    "unknown-version",
    path,
    `${what} ${JSON.stringify(value)} is not supported. Supported versions: ${supported.join(", ")}.`,
  );
}

function decodeJson(input) {
  if (typeof input === "string") {
    const bytes = byteLength(input);
    if (bytes > LIMITS.maxImportBytes) {
      return malformed([issue(
        "limit",
        "",
        `Import is ${bytes} bytes; the maximum is ${LIMITS.maxImportBytes} bytes.`,
      )]);
    }
    try {
      return { ok: true, value: JSON.parse(input) };
    } catch (error) {
      return malformed([issue("malformed", "", `Import is not valid JSON (${error.message}).`)]);
    }
  }
  if (isPlainObject(input)) return { ok: true, value: input };
  return malformed([issue("malformed", "", "Import must be a JSON object.")]);
}

function readExercise(option, errors) {
  if (option === undefined || option === null) return null;
  if (!isPlainObject(option) || typeof option.id !== "string" || !Array.isArray(option.allowedTypes)) {
    errors.push(issue("malformed", "exercise", "Exercise option must be a parsed exercise."));
    return null;
  }
  return option;
}

function checkConfig(config, type, path, errors) {
  if (!isPlainObject(config)) {
    errors.push(issue("malformed", path, "Config must be an object."));
    return {};
  }
  const allowed = new Set(type.properties.map((property) => property.name));
  unknownKeys(config, allowed, path, errors);
  const normalized = {};
  for (const property of type.properties) {
    if (!Object.hasOwn(config, property.name)) continue;
    const value = config[property.name];
    const valuePath = joinPath(path, property.name);
    if (property.type === "string") {
      if (typeof value !== "string" || !property.enum.includes(value)) {
        errors.push(issue(
          "property-type",
          valuePath,
          `Property "${property.name}" on ${type.key} must be one of ${property.enum.join(", ")}.`,
        ));
        continue;
      }
    } else if (!isSafeIntegerAtLeast(value, property.minimum)) {
      errors.push(issue(
        "property-type",
        valuePath,
        `Property "${property.name}" on ${type.key} must be an integer of at least ${property.minimum}.`,
      ));
      continue;
    }
    normalized[property.name] = value;
  }
  return normalized;
}

function validateNode(node, index, errors, seen, exercise) {
  const path = `nodes[${index}]`;
  if (!isPlainObject(node)) {
    errors.push(issue("malformed", path, "Node must be an object."));
    return null;
  }
  unknownKeys(node, NODE_KEY_SET, path, errors);
  const idOk = !missingKey(node, "id", path, errors, "Node needs an id.") && checkNodeId(node.id, `${path}.id`, errors);
  if (idOk) claimId(seen, node.id, `${path}.id`, errors);
  const type = componentType(node.type);
  if (!type) {
    errors.push(issue("unknown-type", `${path}.type`, `Type ${JSON.stringify(node.type)} is not in the component registry.`));
  } else if (exercise && !exercise.allowedTypes.includes(node.type)) {
    errors.push(issue("unknown-type", `${path}.type`, `Type "${node.type}" is not allowed in exercise "${exercise.id}".`));
  }
  if (typeof node.label !== "string") {
    errors.push(issue("malformed", `${path}.label`, "Node label must be a string."));
  }
  const config = type ? checkConfig(node.config, type, `${path}.config`, errors) : {};
  if (!type && !isPlainObject(node.config)) {
    errors.push(issue("malformed", `${path}.config`, "Config must be an object."));
  }
  if (!idOk || !type || typeof node.label !== "string") return null;
  return { id: node.id, type: node.type, label: node.label, config };
}

function validateEdge(edge, index, errors, seen, nodesById) {
  const path = `edges[${index}]`;
  if (!isPlainObject(edge)) {
    errors.push(issue("malformed", path, "Edge must be an object."));
    return null;
  }
  unknownKeys(edge, EDGE_KEY_SET, path, errors);
  const idOk = !missingKey(edge, "id", path, errors, "Edge needs an id.") && checkNodeId(edge.id, `${path}.id`, errors);
  if (idOk) claimId(seen, edge.id, `${path}.id`, errors);
  const endpoints = {};
  for (const end of ["from", "to"]) {
    const endPath = `${path}.${end}`;
    if (missingKey(edge, end, path, errors, `Edge needs a ${end} node.`)) continue;
    if (!checkNodeId(edge[end], endPath, errors)) continue;
    if (!nodesById.has(edge[end])) {
      const label = idOk ? edge.id : String(index);
      errors.push(issue("broken-reference", endPath, `Edge "${label}" points at missing node "${edge[end]}".`));
      continue;
    }
    endpoints[end] = edge[end];
  }
  const source = nodesById.get(edge.from);
  const target = nodesById.get(edge.to);
  if (typeof edge.operation !== "string" || !knownOperation(edge.operation)) {
    errors.push(issue("operation", `${path}.operation`, `Operation ${JSON.stringify(edge.operation)} is not a known operation.`));
  } else if (source && target && !operationAllowed(source.type, target.type, edge.operation)) {
    errors.push(issue(
      "operation",
      `${path}.operation`,
      `Operation "${edge.operation}" is not allowed from ${source.type} to ${target.type}.`,
    ));
  }
  const normalized = {
    id: edge.id,
    from: edge.from,
    to: edge.to,
    operation: edge.operation,
  };
  if (Object.hasOwn(edge, "traffic")) {
    if (!TRAFFIC.has(edge.traffic)) {
      errors.push(issue("property-type", `${path}.traffic`, `Traffic must be one of ${TRAFFIC_CLASSES.join(", ")}.`));
    } else {
      normalized.traffic = edge.traffic;
    }
  }
  if (!idOk || !endpoints.from || !endpoints.to || typeof edge.operation !== "string") return null;
  return normalized;
}

function validatePositions(positions, errors, nodeIds) {
  const path = "view.positions";
  if (!isPlainObject(positions)) {
    errors.push(issue("malformed", path, "Positions must be an object."));
    return {};
  }
  const normalized = {};
  for (const key of Object.getOwnPropertyNames(positions)) {
    const pointPath = joinPath(path, key);
    if (!nodeIds.has(key)) {
      errors.push(issue("broken-reference", pointPath, `Position "${key}" does not match a node.`));
      continue;
    }
    const point = positions[key];
    if (!Array.isArray(point) || point.length !== 2 || !point.every(isFiniteNumber)) {
      errors.push(issue("coordinate", pointPath, `Position of "${key}" must be a pair of finite numbers.`));
      continue;
    }
    normalized[key] = [point[0], point[1]];
  }
  return normalized;
}

function validateViewport(viewport, errors) {
  const path = "view.viewport";
  if (!isPlainObject(viewport)) {
    errors.push(issue("malformed", path, "Viewport must be an object."));
    return { x: 0, y: 0, zoom: 1 };
  }
  unknownKeys(viewport, VIEWPORT_KEY_SET, path, errors);
  const normalized = { x: viewport.x, y: viewport.y, zoom: viewport.zoom };
  for (const key of ["x", "y"]) {
    if (!isFiniteNumber(viewport[key])) {
      errors.push(issue("coordinate", `${path}.${key}`, `Viewport ${key} must be a finite number.`));
    }
  }
  if (!isFiniteNumber(viewport.zoom) || viewport.zoom <= 0) {
    errors.push(issue("coordinate", `${path}.zoom`, "Viewport zoom must be a finite number greater than 0."));
  }
  return normalized;
}

function validateGroup(group, index, errors, seen, nodeIds) {
  const path = `view.groups[${index}]`;
  if (!isPlainObject(group)) {
    errors.push(issue("malformed", path, "Group must be an object."));
    return null;
  }
  unknownKeys(group, GROUP_KEY_SET, path, errors);
  const idOk = !missingKey(group, "id", path, errors, "Group needs an id.") && checkNodeId(group.id, `${path}.id`, errors);
  if (idOk) claimId(seen, group.id, `${path}.id`, errors);
  if (typeof group.label !== "string") {
    errors.push(issue("malformed", `${path}.label`, "Group label must be a string."));
  }
  const nodeIdList = [];
  const listed = new Set();
  if (!Array.isArray(group.nodeIds)) {
    errors.push(issue("malformed", `${path}.nodeIds`, "Group node ids must be an array."));
  } else {
    for (let nodeIndex = 0; nodeIndex < group.nodeIds.length; nodeIndex += 1) {
      const nodeId = group.nodeIds[nodeIndex];
      const nodePath = `${path}.nodeIds[${nodeIndex}]`;
      if (!checkNodeId(nodeId, nodePath, errors)) continue;
      if (!nodeIds.has(nodeId)) {
        errors.push(issue("broken-reference", nodePath, `Group "${idOk ? group.id : index}" points at missing node "${nodeId}".`));
        continue;
      }
      if (listed.has(nodeId)) {
        errors.push(issue("duplicate-id", nodePath, `Group "${group.id}" lists node "${nodeId}" more than once.`));
        continue;
      }
      listed.add(nodeId);
      nodeIdList.push(nodeId);
    }
  }
  if (!idOk || typeof group.label !== "string" || !Array.isArray(group.nodeIds)) return null;
  return { id: group.id, label: group.label, nodeIds: nodeIdList };
}

function validateNote(note, index, errors, seen) {
  const path = `view.notes[${index}]`;
  if (!isPlainObject(note)) {
    errors.push(issue("malformed", path, "Note must be an object."));
    return null;
  }
  unknownKeys(note, NOTE_KEY_SET, path, errors);
  const idOk = !missingKey(note, "id", path, errors, "Note needs an id.") && checkNodeId(note.id, `${path}.id`, errors);
  if (idOk) claimId(seen, note.id, `${path}.id`, errors);
  if (typeof note.text !== "string") {
    errors.push(issue("malformed", `${path}.text`, "Note text must be a string."));
  }
  const normalized = { id: note.id, text: note.text };
  const hasX = Object.hasOwn(note, "x");
  const hasY = Object.hasOwn(note, "y");
  if (hasX || hasY) {
    if (!isFiniteNumber(note.x) || !isFiniteNumber(note.y)) {
      errors.push(issue("coordinate", path, `Note "${idOk ? note.id : index}" needs a pair of finite coordinates.`));
    } else {
      normalized.x = note.x;
      normalized.y = note.y;
    }
  }
  if (!idOk || typeof note.text !== "string") return null;
  return normalized;
}

function validateView(view, errors, seen, nodeIds) {
  if (!isPlainObject(view)) {
    errors.push(issue("malformed", "view", "View must be an object."));
    return null;
  }
  unknownKeys(view, VIEW_KEY_SET, "view", errors);
  const positions = validatePositions(view.positions, errors, nodeIds);
  const viewport = validateViewport(view.viewport, errors);
  const groups = [];
  const notes = [];
  if (!Array.isArray(view.groups)) {
    errors.push(issue("malformed", "view.groups", "Groups must be an array."));
  } else {
    for (let index = 0; index < view.groups.length; index += 1) {
      const group = validateGroup(view.groups[index], index, errors, seen, nodeIds);
      if (group) groups.push(group);
    }
  }
  if (!Array.isArray(view.notes)) {
    errors.push(issue("malformed", "view.notes", "Notes must be an array."));
  } else {
    for (let index = 0; index < view.notes.length; index += 1) {
      const note = validateNote(view.notes[index], index, errors, seen);
      if (note) notes.push(note);
    }
  }
  return { positions, viewport, groups, notes };
}

function validateAssumptions(assumptions, errors) {
  if (!Array.isArray(assumptions)) {
    errors.push(issue("malformed", "assumptions", "Assumptions must be an array of strings."));
    return [];
  }
  const normalized = [];
  for (let index = 0; index < assumptions.length; index += 1) {
    const assumption = assumptions[index];
    if (typeof assumption !== "string" || assumption.trim() === "") {
      errors.push(issue("malformed", `assumptions[${index}]`, "Each assumption must be a non-empty string."));
      continue;
    }
    normalized.push(assumption);
  }
  return normalized;
}

function validateNodes(nodes, errors, seen, exercise) {
  if (!Array.isArray(nodes)) {
    errors.push(issue("malformed", "nodes", "Nodes must be an array."));
    return [];
  }
  if (nodes.length > LIMITS.maxNodes) {
    errors.push(issue("limit", "nodes", `Import has ${nodes.length} nodes; the limit is ${LIMITS.maxNodes}.`));
    return [];
  }
  const normalized = [];
  for (let index = 0; index < nodes.length; index += 1) {
    const node = validateNode(nodes[index], index, errors, seen, exercise);
    if (node) normalized.push(node);
  }
  return normalized;
}

function validateEdges(edges, errors, seen, nodesById) {
  if (!Array.isArray(edges)) {
    errors.push(issue("malformed", "edges", "Edges must be an array."));
    return [];
  }
  if (edges.length > LIMITS.maxEdges) {
    errors.push(issue("limit", "edges", `Import has ${edges.length} edges; the limit is ${LIMITS.maxEdges}.`));
    return [];
  }
  const normalized = [];
  for (let index = 0; index < edges.length; index += 1) {
    const edge = validateEdge(edges[index], index, errors, seen, nodesById);
    if (edge) normalized.push(edge);
  }
  return normalized;
}

function normalizeDraft(value, exercise, errors) {
  unknownKeys(value, DRAFT_KEY_SET, "", errors);
  if (!supportedVersion(value.schemaVersion, SUPPORTED_SCHEMA_VERSIONS)) {
    errors.push(versionError("schemaVersion", value.schemaVersion, SUPPORTED_SCHEMA_VERSIONS, "Schema version"));
  }
  const exerciseIdOk = checkSlug(value.exerciseId, "exerciseId", errors, "Exercise id");
  if (!supportedVersion(value.exerciseVersion, SUPPORTED_EXERCISE_VERSIONS)) {
    errors.push(versionError("exerciseVersion", value.exerciseVersion, SUPPORTED_EXERCISE_VERSIONS, "Exercise version"));
  }
  if (exercise && exerciseIdOk && value.exerciseId !== exercise.id) {
    errors.push(issue(
      "exercise-mismatch",
      "exerciseId",
      `Draft exercise "${value.exerciseId}" does not match "${exercise.id}".`,
    ));
  }
  if (!isSafeIntegerAtLeast(value.revision, 0)) {
    errors.push(issue("malformed", "revision", "Revision must be a non-negative integer."));
  }
  const seen = new Map();
  const nodesOverLimit = Array.isArray(value.nodes) && value.nodes.length > LIMITS.maxNodes;
  const nodes = validateNodes(value.nodes, errors, seen, exercise);
  const nodesById = new Map(nodes.map((node) => [node.id, node]));
  let edges = [];
  if (nodesOverLimit) {
    if (!Array.isArray(value.edges)) {
      errors.push(issue("malformed", "edges", "Edges must be an array."));
    } else if (value.edges.length > LIMITS.maxEdges) {
      errors.push(issue("limit", "edges", `Import has ${value.edges.length} edges; the limit is ${LIMITS.maxEdges}.`));
    }
  } else {
    edges = validateEdges(value.edges, errors, seen, nodesById);
  }
  const view = nodesOverLimit
    ? { positions: {}, viewport: { x: 0, y: 0, zoom: 1 }, groups: [], notes: [] }
    : validateView(value.view, errors, seen, new Set(nodesById.keys()));
  const assumptions = validateAssumptions(value.assumptions, errors);
  if (typeof value.decision !== "string") {
    errors.push(issue("malformed", "decision", "Decision must be a string."));
  }
  if (!view) return null;
  return {
    schemaVersion: value.schemaVersion,
    exerciseId: value.exerciseId,
    exerciseVersion: value.exerciseVersion,
    revision: value.revision,
    nodes,
    edges,
    view,
    assumptions,
    decision: value.decision,
  };
}

function connectivityOf(document) {
  if (document.nodes.length === 0) return "blank";
  const incident = new Set();
  for (const edge of document.edges) {
    incident.add(edge.from);
    incident.add(edge.to);
  }
  const linked = document.nodes.every((node) => incident.has(node.id));
  return linked ? "linked" : "partial";
}

function semanticConfig(config) {
  const projected = {};
  for (const key of Object.keys(config).sort()) projected[key] = config[key];
  return projected;
}

function semanticEdge(edge) {
  const projected = {
    id: edge.id,
    from: edge.from,
    to: edge.to,
    operation: edge.operation,
  };
  if (Object.hasOwn(edge, "traffic")) projected.traffic = edge.traffic;
  return projected;
}

// Ids are unique inside one document, not across exercises.
export function parseDraft(input, options = {}) {
  const decoded = decodeJson(input);
  if (!decoded.ok) return decoded;
  const errors = [];
  findUnsafe(decoded.value, "", errors, 0);
  if (errors.length) return malformed(errors);
  const exercise = readExercise(options.exercise, errors);
  const document = normalizeDraft(decoded.value, exercise, errors);
  if (errors.length || !document) return malformed(errors);
  return {
    ok: true,
    status: "valid",
    connectivity: connectivityOf(document),
    document,
  };
}

export function serializeDraft(document) {
  const parsed = parseDraft(document);
  if (!parsed.ok) throw new Error(parsed.errors.map((error) => error.message).join(" "));
  // Compact encoding keeps a document accepted at the import ceiling re-importable.
  return JSON.stringify(parsed.document);
}

export function projectSemantics(document) {
  const parsed = parseDraft(document);
  if (!parsed.ok) throw new Error(parsed.errors.map((error) => error.message).join(" "));
  const nodes = parsed.document.nodes.map((node) => ({
    id: node.id,
    type: node.type,
    config: semanticConfig(node.config),
  }));
  nodes.sort((left, right) => (left.id < right.id ? -1 : left.id > right.id ? 1 : 0));
  const edges = parsed.document.edges.map(semanticEdge);
  edges.sort((left, right) => (left.id < right.id ? -1 : left.id > right.id ? 1 : 0));
  return {
    exerciseId: parsed.document.exerciseId,
    exerciseVersion: parsed.document.exerciseVersion,
    nodes,
    edges,
  };
}

export function blankDraft(exerciseId = "notifications", exerciseVersion = 1) {
  const parsed = parseDraft({
    schemaVersion: SUPPORTED_SCHEMA_VERSIONS[0],
    exerciseId,
    exerciseVersion,
    revision: 0,
    nodes: [],
    edges: [],
    view: {
      positions: {},
      viewport: { x: 0, y: 0, zoom: 1 },
      groups: [],
      notes: [],
    },
    assumptions: [],
    decision: "",
  });
  if (!parsed.ok) throw new Error(parsed.errors.map((error) => error.message).join(" "));
  return parsed.document;
}
