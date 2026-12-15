import type { ReactNode } from "react";
import {
  and,
  ArrayControlProps,
  composePaths,
  createDefaultValue,
  hasType,
  JsonSchema,
  resolveSchema,
  schemaMatches,
  schemaSubPathMatches,
  Tester,
  uiTypeIs,
  UISchemaElement,
} from "@jsonforms/core";
import { JsonFormsDispatch } from "@jsonforms/react";
import {
  ErrorMessage,
  Flex,
  Heading,
  IconButton,
  Message,
  Text,
} from "@atomicjolt/atomic-elements";
import { useControlProps } from "../../hooks/useControlProps.js";
import { headingLevel, HeadingLevel } from "../../layouts/heading.js";

// What the array controls share: the heading with its add button, the empty
// message, the array's own errors, each item's move / remove buttons, and the
// testers' common ground.

export interface AtomicArrayControlOptions {
  /** Element the array's label renders as. @default "h3" */
  headingLevel?: HeadingLevel;
  /** Font size of the array's label: an atomic-elements scale step. @default "3" */
  headingSize?: string;
}

/**
 * The array's items and how to name them. `itemTitle` names items for
 * screen readers ("<itemTitle> 1"); it defaults to the array's label.
 */
export function useArrayControl(props: ArrayControlProps, itemTitle?: string) {
  const { label, description, errorMessage, isInvalid, options } =
    useControlProps(props as any);
  const name = label || "Items";
  const items: unknown[] = Array.isArray(props.data) ? props.data : [];
  const itemName = (index: number) => `${itemTitle || name} ${index + 1}`;

  return {
    name,
    description,
    errorMessage,
    isInvalid,
    options: options as AtomicArrayControlOptions,
    items,
    itemName,
  };
}

/** Renders one item with the form's renderers. */
export function dispatchItem(
  props: ArrayControlProps,
  index: number,
  uischema: UISchemaElement
) {
  const { schema, path, enabled, renderers, cells } = props;
  return (
    <JsonFormsDispatch
      schema={schema}
      uischema={uischema}
      path={composePaths(path, String(index))}
      enabled={enabled}
      renderers={renderers}
      cells={cells}
    />
  );
}

/** The heading, the add button, the items (or the empty message) and errors. */
export function ArrayShell(props: {
  control: ArrayControlProps;
  array: ReturnType<typeof useArrayControl>;
  children: ReactNode;
}) {
  const { control, array, children } = props;
  const { enabled, required, path, schema, rootSchema, addItem } = control;
  const { name, description, errorMessage, isInvalid, options, items } = array;

  return (
    <div role="group" aria-label={name}>
      <Flex $direction="column" $gap="3">
        <Flex $justify="space-between" $align="center" $gap="2">
          <div>
            <Heading
              as={headingLevel(options.headingLevel, "h3")}
              $size={options.headingSize ?? "3"}
            >
              {name}
              {required && " *"}
            </Heading>
            {description && <Message>{description}</Message>}
          </div>
          {enabled && (
            <IconButton
              icon="add"
              aria-label={`Add ${name}`}
              onPress={() =>
                addItem(path, createDefaultValue(schema, rootSchema))()
              }
            />
          )}
        </Flex>

        {items.length === 0 && (
          <Text as="p" $size="3">
            {enabled ? "None yet. Use + to add one." : "None"}
          </Text>
        )}

        {children}

        <ErrorMessage isInvalid={isInvalid}>{errorMessage}</ErrorMessage>
      </Flex>
    </div>
  );
}

/** Move up, move down and remove for one item; nothing when read-only. */
export function ItemActions(props: {
  control: ArrayControlProps;
  array: ReturnType<typeof useArrayControl>;
  index: number;
}) {
  const { control, array, index } = props;
  const { enabled, path, moveUp, moveDown, removeItems } = control;
  const itemName = array.itemName(index);
  if (!enabled) return null;

  return (
    <Flex $gap="1">
      <IconButton
        icon="arrow_upward"
        aria-label={`Move ${itemName} up`}
        isDisabled={index === 0}
        onPress={() => moveUp?.(path, index)()}
      />
      <IconButton
        icon="arrow_downward"
        aria-label={`Move ${itemName} down`}
        isDisabled={index === array.items.length - 1}
        onPress={() => moveDown?.(path, index)()}
      />
      <IconButton
        icon="delete"
        aria-label={`Remove ${itemName}`}
        onPress={() => removeItems?.(path, [index])()}
      />
    </Flex>
  );
}

/** A Control for an array with one item schema matching `items`. */
export function arrayOf(items: (schema: JsonSchema) => boolean): Tester {
  return and(
    uiTypeIs("Control"),
    schemaMatches(
      (schema) =>
        hasType(schema, "array") &&
        typeof schema.items === "object" &&
        !Array.isArray(schema.items)
    ),
    schemaSubPathMatches("items", (schema, rootSchema) =>
      items(
        (schema.$ref && resolveSchema(rootSchema, schema.$ref, rootSchema)) ||
          schema
      )
    )
  );
}
