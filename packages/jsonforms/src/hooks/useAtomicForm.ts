import { useCallback, useMemo, useState } from "react";
import type {
  JsonFormsCellRendererRegistryEntry,
  JsonFormsCore,
  JsonFormsI18nState,
  JsonFormsRendererRegistryEntry,
  JsonSchema,
  UISchemaElement,
  ValidationMode,
} from "@jsonforms/core";
import type { JsonFormsInitStateProps, JsonFormsReactProps } from "@jsonforms/react";
import type { Ajv } from "ajv";
import type { ErrorObject } from "ajv";
import equal from "fast-deep-equal";
import { createAtomicAjv } from "../validation/createAtomicAjv.js";
import { atomicTranslateError } from "../validation/translateError.js";
import { atomicCells, atomicRenderers } from "../registry.js";
import { fillClearedFields, type ClearedFields } from "../util/clearedFields.js";

const defaultAjv = createAtomicAjv();

export interface UseAtomicFormOptions<T> {
  /** Must be referentially stable (memoise it). */
  schema: JsonSchema;
  /** Must be referentially stable (memoise it). */
  uischema?: UISchemaElement;
  /** The initial data. `reset()` returns to it. */
  data: T;
  /** Called with the data when the form is submitted and valid. */
  onSubmit: (data: T) => void;
  /**
   * What a cleared field is submitted as: `"omit"` (default) leaves it
   * `undefined`, which JSON drops; `"empty"` sends `""`, `[]` or `null` by
   * type; a function decides per field. Only fields that had a value when the
   * form loaded count as cleared. The form itself keeps `undefined`, so
   * `required` still applies.
   */
  clearedFields?: ClearedFields;
  /** Cross-field / business rules. Build errors with `fieldError`. */
  validate?: (data: T) => ErrorObject[];
  /** Errors from the server. Each is dropped once its field's value changes. */
  serverErrors?: ErrorObject[];
  /** Defaults to a shared `createAtomicAjv()` instance. Must be stable. */
  ajv?: Ajv;
  renderers?: JsonFormsRendererRegistryEntry[];
  cells?: JsonFormsCellRendererRegistryEntry[];
  readonly?: boolean;
  i18n?: JsonFormsI18nState;
  config?: any;
}

export interface UseAtomicFormResult<T> {
  /** Current data. May hold a not-yet-valid value (e.g. unparseable text). */
  data: T;
  errors: ErrorObject[];
  isValid: boolean;
  isDirty: boolean;
  /**
   * Whether errors are shown: false until a submit is blocked, then true until
   * `reset()`. Use it to show errors no control displays, e.g.
   * `showErrors && !isValid && <ErrorSummary errors={errors} />`.
   */
  showErrors: boolean;
  /** Calls `onSubmit` if valid; otherwise shows all errors. */
  submit: () => void;
  /** Restores the initial data and hides errors again. */
  reset: () => void;
  /** Spread onto `<JsonForms>`. */
  props: JsonFormsInitStateProps & JsonFormsReactProps;
}

export function useAtomicForm<T>(options: UseAtomicFormOptions<T>): UseAtomicFormResult<T> {
  const {
    data: initialData,
    onSubmit,
    clearedFields = "omit",
    validate,
    serverErrors,
    ajv = defaultAjv,
    renderers = atomicRenderers,
    cells = atomicCells,
    i18n,
    ...rest
  } = options;

  // The initial data with schema defaults applied (AJV's `useDefaults`), as
  // JSON Forms will see it. `isDirty` and `reset()` compare to this, so a
  // defaulted key doesn't count as a change. The caller's object is never
  // passed to JSON Forms: it validates in place, which would write the
  // defaults into it.
  const baseline = useMemo(
    () => validateData(ajv, rest.schema, initialData),
    [ajv, rest.schema, initialData],
  );

  const [data, setData] = useState<T>(() => structuredClone(baseline.data));
  // JSON Forms reports errors through a debounced onChange, so validate the
  // initial data here; otherwise the form counts as valid until the first emit.
  const [schemaErrors, setSchemaErrors] = useState<ErrorObject[]>(baseline.errors);
  const [validationMode, setValidationMode] =
    useState<ValidationMode>("ValidateAndHide");

  const customErrors = useMemo(() => validate?.(data) ?? [], [validate, data]);

  // A server error is about the data as it was when the error arrived. Once
  // that field changes, the error no longer applies.
  const [serverSnapshot, setServerSnapshot] = useState({ serverErrors, data });
  let submittedData = serverSnapshot.data;
  if (serverSnapshot.serverErrors !== serverErrors) {
    submittedData = data;
    setServerSnapshot({ serverErrors, data });
  }

  const activeServerErrors = useMemo(
    () =>
      (serverErrors ?? []).filter((error) =>
        equal(
          valueAt(data, error.instancePath),
          valueAt(submittedData, error.instancePath),
        ),
      ),
    [serverErrors, data, submittedData],
  );

  const additionalErrors = useMemo(
    () => [...customErrors, ...activeServerErrors],
    [customErrors, activeServerErrors],
  );

  const errors = useMemo(
    () => [...schemaErrors, ...additionalErrors],
    [schemaErrors, additionalErrors],
  );
  const isValid = errors.length === 0;

  const onChange = useCallback(
    ({ data: next, errors: nextErrors }: Pick<JsonFormsCore, "data" | "errors">) => {
      // Note: JSON Forms debounces this by 10ms, so `data` / `errors` trail
      // keystrokes slightly.
      setData(next);
      setSchemaErrors(nextErrors ?? []);
    },
    [],
  );

  const submit = useCallback(() => {
    if (isValid) {
      onSubmit(fillClearedFields(rest.schema, baseline.data, data, clearedFields));
    } else {
      setValidationMode("ValidateAndShow");
    }
  }, [isValid, onSubmit, data, rest.schema, baseline, clearedFields]);

  const reset = useCallback(() => {
    setData(structuredClone(baseline.data));
    setValidationMode("ValidateAndHide");
  }, [baseline]);

  return {
    data,
    errors,
    isValid,
    isDirty: !equal(data, baseline.data),
    showErrors: validationMode === "ValidateAndShow",
    submit,
    reset,
    props: {
      ...rest,
      data,
      ajv,
      renderers,
      cells,
      validationMode,
      additionalErrors,
      i18n: { translateError: atomicTranslateError, ...i18n },
      onChange,
    },
  };
}

/**
 * Validates a clone of `data`, so `useDefaults` writes into the clone rather
 * than the caller's data. Returns the clone (with defaults) and its errors.
 */
function validateData<T>(
  ajv: Ajv,
  schema: JsonSchema,
  data: T,
): { data: T; errors: ErrorObject[] } {
  const validate = ajv.compile(schema);
  const defaulted = structuredClone(data);
  validate(defaulted);
  return { data: defaulted, errors: validate.errors ?? [] };
}

function valueAt(data: unknown, instancePath: string): unknown {
  if (!instancePath) return data;
  return instancePath
    .split("/")
    .slice(1)
    .reduce<any>((value, key) => (value == null ? undefined : value[key]), data);
}
