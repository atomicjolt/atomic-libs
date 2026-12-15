import type { JsonSchema } from "@jsonforms/core";

/**
 * What a cleared field is submitted as. A cleared field holds `undefined`,
 * which `JSON.stringify` leaves out, so an API that only updates the keys it
 * receives would keep the old value.
 *
 * - `"omit"` (default): submit `undefined`, as the form holds it.
 * - `"empty"`: `""` for strings, `[]` for arrays, `null` for anything else.
 * - a function: called with the field's dotted path and schema; its return
 *   value is submitted (`undefined` leaves the field out).
 */
export type ClearedFields = "omit" | "empty" | ((path: string, schema: JsonSchema) => unknown);

/**
 * Returns `data` with each cleared field filled in: a field described by the
 * schema that had a value in `initial` and is now `undefined`. Nested objects
 * are followed; keys the schema doesn't describe are left alone, so a
 * free-form object can still drop them. Doesn't change `data`.
 */
export function fillClearedFields<T>(
  schema: JsonSchema | undefined,
  initial: unknown,
  data: T,
  cleared: ClearedFields,
): T {
  if (cleared === "omit") return data;
  const valueFor = cleared === "empty" ? (_path: string, property: JsonSchema) => emptyValue(property) : cleared;
  return fill(schema, initial, data, valueFor, "");
}

function fill<T>(
  schema: JsonSchema | undefined,
  initial: unknown,
  data: T,
  valueFor: (path: string, schema: JsonSchema) => unknown,
  prefix: string,
): T {
  if (!isPlainObject(initial) || !isPlainObject(data)) return data;

  const result: Record<string, unknown> = { ...data };
  const properties = (schema?.properties ?? {}) as Record<string, JsonSchema>;

  for (const [key, property] of Object.entries(properties)) {
    const before = initial[key];
    if (before === undefined) continue;

    const path = prefix ? `${prefix}.${key}` : key;
    const value = result[key];

    if (value === undefined) {
      const replacement = valueFor(path, property);
      if (replacement === undefined) delete result[key];
      else result[key] = replacement;
    } else if (isPlainObject(before) && isPlainObject(value)) {
      result[key] = fill(property, before, value, valueFor, path);
    }
  }

  return result as T;
}

function emptyValue(schema: JsonSchema): unknown {
  const types = schema.type === undefined ? [] : [schema.type].flat();
  if (types.includes("array")) return [];
  if (types.includes("string")) return "";
  return null;
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
