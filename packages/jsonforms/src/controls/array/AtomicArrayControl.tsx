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
import { JsonFormsDispatch, withJsonFormsArrayControlProps } from "@jsonforms/react";
import { Button, ErrorMessage, Flex, Group, IconButton, Label, Message, Text } from "@atomicjolt/atomic-elements";
import { useControlProps } from "../../hooks/useControlProps.js";

/**
 * An array as a list of items, each rendered with the normal controls for
 * its schema, with buttons to add, remove and reorder items.
 *
 * - Scalar items (strings, numbers, choices, ...) get one control each, with
 *   no visible label; they're named "<label> 1", "<label> 2", ...
 * - Object items render their fields: `options.detail` (a uischema whose
 *   scopes are relative to the item) or, without it, a VerticalLayout of every
 *   property.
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
    id,
    renderers,
    cells,
    addItem,
    removeItems,
    moveUp,
    moveDown,
  } = props;
  const { label, description, errorMessage, isInvalid } = useControlProps(props as any);
  const name = label || "Items";

  const items: unknown[] = Array.isArray(data) ? data : [];
  const isObject = hasType(schema, "object");

  // Object items share one layout; scalar items each need their own name.
  const objectUiSchema = useMemo(
    () =>
      isObject
        ? findUISchema(uischemas ?? [], schema, uischema.scope, path, "VerticalLayout", uischema as ControlElement, rootSchema)
        : undefined,
    [isObject, uischemas, schema, uischema, path, rootSchema],
  );

  if (!visible) return null;

  const itemName = (index: number) => `${name} ${index + 1}`;
  const itemUiSchema = (index: number): UISchemaElement =>
    objectUiSchema ??
    ({
      type: "Control",
      scope: "#",
      label: false,
      options: { props: { "aria-label": itemName(index) } },
    } as ControlElement);

  const labelId = `${id}-label`;

  return (
    <div role="group" aria-labelledby={labelId} id={id}>
      <Flex $direction="column" $gap="3">
        <div>
          <Label id={labelId}>{name}</Label>
          {description && <Message>{description}</Message>}
        </div>

        {items.length === 0 && <Text>No items</Text>}

        {items.map((_, index) => (
          <Flex key={index} $gap="2" $align="start">
            <Group aria-label={itemName(index)} style={{ flex: "1 1 0", minWidth: 0 }}>
              <div style={{ flex: "1 1 0", minWidth: 0 }}>
                <JsonFormsDispatch
                  schema={schema}
                  uischema={itemUiSchema(index)}
                  path={composePaths(path, String(index))}
                  enabled={enabled}
                  renderers={renderers}
                  cells={cells}
                />
              </div>
            </Group>
            {enabled && (
              <Flex $gap="1">
                <IconButton
                  icon="arrow_upward"
                  size="small"
                  aria-label={`Move ${itemName(index)} up`}
                  isDisabled={index === 0}
                  onPress={() => moveUp?.(path, index)()}
                />
                <IconButton
                  icon="arrow_downward"
                  size="small"
                  aria-label={`Move ${itemName(index)} down`}
                  isDisabled={index === items.length - 1}
                  onPress={() => moveDown?.(path, index)()}
                />
                <IconButton
                  icon="delete"
                  size="small"
                  aria-label={`Remove ${itemName(index)}`}
                  onPress={() => removeItems?.(path, [index])()}
                />
              </Flex>
            )}
          </Flex>
        ))}

        <ErrorMessage isInvalid={isInvalid}>{errorMessage}</ErrorMessage>

        {enabled && (
          <div>
            <Button aria-label={`Add ${name}`} onPress={() => addItem(path, createDefaultValue(schema, rootSchema))()}>
              Add
            </Button>
          </div>
        )}
      </Flex>
    </div>
  );
}

const isListArray = schemaMatches(
  (schema: JsonSchema) =>
    hasType(schema, "array") && typeof schema.items === "object" && !Array.isArray(schema.items),
);

/**
 * Arrays with one item schema. Rank 3, so an array of choices goes to the
 * multi-select (rank 5) unless it has `options.format: "list"`.
 */
export const atomicArrayControlTester: RankedTester = rankWith(3, and(uiTypeIs("Control"), isListArray));

export const AtomicArrayControlRenderer = withJsonFormsArrayControlProps(AtomicArrayControl);
