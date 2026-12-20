import rawRegistry from "../schemas/registry.json" with { type: "json" };
import { COMPONENT_GROUPS } from "../schemas/exercise.mjs";
import { SUPPORTED_REGISTRY_VERSIONS } from "../schemas/versions.mjs";
import {
  checkSlug,
  findUnsafe,
  isPlainObject,
  issue,
  malformed,
  missingKey,
  nonEmptyString,
  supportedVersion,
  unknownKeys,
} from "./safety.mjs";

const REGISTRY_KEYS = new Set(["registryVersion", "types"]);
const TYPE_KEYS = new Set(["key", "group", "description", "properties", "produces", "accepts"]);
const PROPERTY_KEYS = new Set(["name", "type", "enum", "minimum"]);
const PROPERTY_TYPES = new Set(["string", "integer"]);
const OPERATION_NAME = /^[a-z][a-z-]{0,31}$/;
const PROPERTY_NAME = /^[A-Za-z][A-Za-z0-9]{0,63}$/;
const GROUPS = new Set(COMPONENT_GROUPS);

function checkNameList(values, path, errors, what) {
  if (!Array.isArray(values)) {
    errors.push(issue("malformed", path, `${what} must be an array.`));
    return [];
  }
  const names = [];
  const seen = new Set();
  for (let index = 0; index < values.length; index += 1) {
    const name = values[index];
    const itemPath = `${path}[${index}]`;
    if (typeof name !== "string" || !OPERATION_NAME.test(name)) {
      errors.push(issue("malformed", itemPath, `${what} entries must be lowercase operation names.`));
      continue;
    }
    if (seen.has(name)) {
      errors.push(issue("duplicate-id", itemPath, `${what} lists "${name}" more than once.`));
      continue;
    }
    seen.add(name);
    names.push(name);
  }
  return names;
}

function checkProperty(property, path, errors) {
  if (!isPlainObject(property)) {
    errors.push(issue("malformed", path, "A component property must be an object."));
    return null;
  }
  unknownKeys(property, PROPERTY_KEYS, path, errors);
  if (missingKey(property, "name", path, errors, "A component property needs a name.")) return null;
  if (missingKey(property, "type", path, errors, "A component property needs a type.")) return null;
  if (typeof property.name !== "string" || !PROPERTY_NAME.test(property.name)) {
    errors.push(issue("malformed", `${path}.name`, "Property names must be identifiers."));
    return null;
  }
  if (!PROPERTY_TYPES.has(property.type)) {
    errors.push(issue("property-type", `${path}.type`, `Property type "${String(property.type)}" is not supported.`));
    return null;
  }
  const normalized = { name: property.name, type: property.type };
  if (property.type === "string") {
    if (!Array.isArray(property.enum) || property.enum.length === 0) {
      errors.push(issue("property-type", `${path}.enum`, `Property "${property.name}" needs a list of allowed strings.`));
      return null;
    }
    const choices = [];
    for (let index = 0; index < property.enum.length; index += 1) {
      const choice = property.enum[index];
      if (typeof choice !== "string" || choice.trim() === "") {
        errors.push(issue("property-type", `${path}.enum[${index}]`, `Allowed values of "${property.name}" must be non-empty strings.`));
        return null;
      }
      choices.push(choice);
    }
    normalized.enum = choices;
  } else if (Object.hasOwn(property, "enum")) {
    errors.push(issue("property-type", `${path}.enum`, `Integer property "${property.name}" cannot list string choices.`));
  }
  if (property.type === "integer") {
    if (!Number.isSafeInteger(property.minimum)) {
      errors.push(issue("property-type", `${path}.minimum`, `Property "${property.name}" needs an integer minimum.`));
      return null;
    }
    normalized.minimum = property.minimum;
  } else if (Object.hasOwn(property, "minimum")) {
    errors.push(issue("property-type", `${path}.minimum`, `String property "${property.name}" cannot set a numeric minimum.`));
  }
  return normalized;
}

function checkType(type, index, errors, seenKeys) {
  const path = `types[${index}]`;
  if (!isPlainObject(type)) {
    errors.push(issue("malformed", path, "A component type must be an object."));
    return null;
  }
  unknownKeys(type, TYPE_KEYS, path, errors);
  if (!checkSlug(type.key, `${path}.key`, errors, "Component type")) return null;
  if (seenKeys.has(type.key)) {
    errors.push(issue("duplicate-id", `${path}.key`, `Component type "${type.key}" is already defined.`));
    return null;
  }
  seenKeys.add(type.key);
  if (typeof type.group !== "string" || !GROUPS.has(type.group)) {
    errors.push(issue("malformed", `${path}.group`, `Component "${type.key}" must use a known group.`));
  }
  nonEmptyString(type.description, `${path}.description`, errors, `Component "${type.key}" needs a description.`);
  if (!Array.isArray(type.properties)) {
    errors.push(issue("malformed", `${path}.properties`, `Component "${type.key}" needs a property list.`));
    return null;
  }
  const properties = [];
  const propertyNames = new Set();
  for (let propertyIndex = 0; propertyIndex < type.properties.length; propertyIndex += 1) {
    const property = checkProperty(type.properties[propertyIndex], `${path}.properties[${propertyIndex}]`, errors);
    if (!property) continue;
    if (propertyNames.has(property.name)) {
      errors.push(issue("duplicate-id", `${path}.properties[${propertyIndex}].name`, `Property "${property.name}" is repeated on "${type.key}".`));
      continue;
    }
    propertyNames.add(property.name);
    properties.push(property);
  }
  const produces = checkNameList(type.produces, `${path}.produces`, errors, "Outgoing operations");
  const accepts = checkNameList(type.accepts, `${path}.accepts`, errors, "Incoming operations");
  return {
    key: type.key,
    group: type.group,
    description: type.description,
    properties,
    produces,
    accepts,
  };
}

export function parseRegistry(input) {
  const errors = [];
  findUnsafe(input, "", errors, 0);
  if (errors.length) return malformed(errors);
  if (!isPlainObject(input)) {
    return malformed([issue("malformed", "", "A component registry must be a JSON object.")]);
  }
  unknownKeys(input, REGISTRY_KEYS, "", errors);
  if (!supportedVersion(input.registryVersion, SUPPORTED_REGISTRY_VERSIONS)) {
    errors.push(issue(
      "unknown-version",
      "registryVersion",
      `Registry version ${JSON.stringify(input.registryVersion)} is not supported. Supported versions: ${SUPPORTED_REGISTRY_VERSIONS.join(", ")}.`,
    ));
  }
  if (!Array.isArray(input.types) || input.types.length === 0) {
    errors.push(issue("malformed", "types", "A component registry needs at least one type."));
    if (errors.length) return malformed(errors);
  }
  const types = [];
  const seenKeys = new Set();
  for (let index = 0; index < input.types.length; index += 1) {
    const type = checkType(input.types[index], index, errors, seenKeys);
    if (type) types.push(type);
  }
  if (errors.length) return malformed(errors);
  return {
    ok: true,
    status: "valid",
    registry: { registryVersion: input.registryVersion, types },
  };
}

function freezeDeep(value) {
  if (Array.isArray(value)) {
    value.forEach(freezeDeep);
    return Object.freeze(value);
  }
  if (isPlainObject(value)) {
    for (const key of Object.keys(value)) freezeDeep(value[key]);
    return Object.freeze(value);
  }
  return value;
}

const loaded = parseRegistry(rawRegistry);
if (!loaded.ok) {
  throw new Error(loaded.errors.map((error) => error.message).join(" "));
}

const bundled = freezeDeep(loaded.registry);
const typesByKey = new Map(bundled.types.map((type) => [type.key, type]));
const operationNames = new Set();
for (const type of bundled.types) {
  for (const name of type.produces) operationNames.add(name);
  for (const name of type.accepts) operationNames.add(name);
}

export function componentRegistry() {
  return bundled;
}

export function componentType(key) {
  return typesByKey.get(key) ?? null;
}

export function knownOperation(operation) {
  return operationNames.has(operation);
}

export function operationAllowed(sourceType, targetType, operation) {
  const source = typesByKey.get(sourceType);
  const target = typesByKey.get(targetType);
  if (!source || !target) return false;
  return source.produces.includes(operation) && target.accepts.includes(operation);
}
