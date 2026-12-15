import { useMemo } from "react";
import {
  and,
  ArrayControlProps,
  composePaths,
  ControlElement,
  createDefaultValue,
  findUISchema,
  hasType,
  JsonSchema,
  RankedTester,
  rankWith,
  schemaMatches,
  uiTypeIs,
  UISchemaElement,
} from "@jsonforms/core";
import {
  JsonFormsDispatch,
  withJsonFormsArrayControlProps,
} from "@jsonforms/react";
import {
  Card,
  ErrorMessage,
  Flex,
  Group,
  Heading,
  IconButton,
  Message,
  Text,
} from "@atomicjolt/atomic-elements";
import { useControlProps } from "../../hooks/useControlProps.js";
import { headingLevel, HeadingLevel } from "../../layouts/heading.js";

export interface AtomicArrayControlOptions {
  /** Element the array's label renders as. @default "h3" */
  headingLevel?: HeadingLevel;
  /** Font size of the array's label: an atomic-elements scale step. @default "3" */
  headingSize?: string;
}

/**
 * An array as a list of items, each rendered with the normal controls for
 * its schema. The array's label is a heading with an add button beside it.
 *
 * - Scalar items (strings, numbers, choices, ...) get one control each, with
 *   no visible label, and move / remove buttons beside it. They're named
 *   "<label> 1", "<label> 2", ...
 * - Object items each get a card titled "<item title> 1" (the item schema's
 *   `title`, else the array's label), with the move / remove buttons in its
 *   header. The card holds `options.detail` (a uischema whose scopes are
 *   relative to the item) or, without it, a VerticalLayout of every property.
 *
 * An array of `enum` / `oneOf` choices renders as a multi-select instead,
 * unless `options.format: "list"` asks for this control. A read-only form has
 * no add, remove or move buttons.
 */
export function AtomicArrayControl(props: ArrayControlProps) {
  const {
    data,
    path,
    schema,
    rootSchema,
    uischema,
    uischemas,
    enabled,
    visible,
    required,
    renderers,
    cells,
    addItem,
    removeItems,
    moveUp,
    moveDown,
  } = props;
  const { label, description, errorMessage, isInvalid, options } =
    useControlProps(props as any);
  const { headingLevel: level, headingSize = "3" } =
    options as AtomicArrayControlOptions;
  const name = label || "Items";

  const items: unknown[] = Array.isArray(data) ? data : [];
  const isObject = hasType(schema, "object");

  // Object items share one layout; scalar items each need their own name.
  const objectUiSchema = useMemo(
    () =>
      isObject
        ? findUISchema(
            uischemas ?? [],
            schema,
            uischema.scope,
            path,
            "VerticalLayout",
            uischema as ControlElement,
            rootSchema
          )
        : undefined,
    [isObject, uischemas, schema, uischema, path, rootSchema]
  );

  if (!visible) return null;

  const itemName = (index: number) =>
    `${isObject && schema.title ? schema.title : name} ${index + 1}`;

  const dispatch = (index: number, itemUiSchema: UISchemaElement) => (
    <JsonFormsDispatch
      schema={schema}
      uischema={itemUiSchema}
      path={composePaths(path, String(index))}
      enabled={enabled}
      renderers={renderers}
      cells={cells}
    />
  );

  const actions = (index: number) =>
    enabled && (
      <Flex $gap="1">
        <IconButton
          icon="arrow_upward"
          aria-label={`Move ${itemName(index)} up`}
          isDisabled={index === 0}
          onPress={() => moveUp?.(path, index)()}
        />
        <IconButton
          icon="arrow_downward"
          aria-label={`Move ${itemName(index)} down`}
          isDisabled={index === items.length - 1}
          onPress={() => moveDown?.(path, index)()}
        />
        <IconButton
          icon="delete"
          aria-label={`Remove ${itemName(index)}`}
          onPress={() => removeItems?.(path, [index])()}
        />
      </Flex>
    );

  const objectItem = (index: number) => (
    <div key={index} role="group" aria-label={itemName(index)}>
      <Card>
        <Card.Header $justify="space-between" $align="center">
          <Card.Title>{itemName(index)}</Card.Title>
          {actions(index)}
        </Card.Header>
        {/* Straight in the card, not a Card.Panel: the panel's fill would
            sit behind the inputs' own fill. */}
        <div>{dispatch(index, objectUiSchema!)}</div>
      </Card>
    </div>
  );

  const scalarItem = (index: number) => (
    <Flex key={index} $gap="2" $align="start">
      <Group
        aria-label={itemName(index)}
        style={{ flex: "1 1 0", minWidth: 0 }}
      >
        <div style={{ flex: "1 1 0", minWidth: 0 }}>
          {dispatch(index, {
            type: "Control",
            scope: "#",
            label: false,
            options: { props: { "aria-label": itemName(index) } },
          } as ControlElement)}
        </div>
      </Group>
      {actions(index)}
    </Flex>
  );

  return (
    <div role="group" aria-label={name}>
      <Flex $direction="column" $gap="3">
        <Flex $justify="space-between" $align="center" $gap="2">
          <div>
            <Heading as={headingLevel(level, "h3")} $size={headingSize}>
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

        {items.map((_, index) =>
          isObject ? objectItem(index) : scalarItem(index)
        )}

        <ErrorMessage isInvalid={isInvalid}>{errorMessage}</ErrorMessage>
      </Flex>
    </div>
  );
}

const isListArray = schemaMatches(
  (schema: JsonSchema) =>
    hasType(schema, "array") &&
    typeof schema.items === "object" &&
    !Array.isArray(schema.items)
);

/**
 * Arrays with one item schema. Rank 3, so an array of choices goes to the
 * multi-select (rank 5) unless it has `options.format: "list"`.
 */
export const atomicArrayControlTester: RankedTester = rankWith(
  3,
  and(uiTypeIs("Control"), isListArray)
);

export const AtomicArrayControlRenderer =
  withJsonFormsArrayControlProps(AtomicArrayControl);
