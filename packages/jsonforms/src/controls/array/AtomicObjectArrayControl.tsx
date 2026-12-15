import { useMemo } from "react";
import {
  ArrayControlProps,
  ControlElement,
  findUISchema,
  hasType,
  RankedTester,
  rankWith,
} from "@jsonforms/core";
import { withJsonFormsArrayControlProps } from "@jsonforms/react";
import { Card } from "@atomicjolt/atomic-elements";
import {
  arrayOf,
  ArrayShell,
  dispatchItem,
  ItemActions,
  useArrayControl,
} from "./arrayParts.js";

/**
 * An array of objects as a list of cards, one per item, each with buttons in
 * its top right to move it up or down or remove it. A card holds
 * `options.detail` (a uischema whose scopes are relative to the item) or,
 * without it, a VerticalLayout of every property. Cards are named
 * "<item title> 1" for screen readers (the item schema's `title`, else the
 * array's label). The array's label is a heading with an add button beside
 * it; a read-only form has no buttons.
 */
export function AtomicObjectArrayControl(props: ArrayControlProps) {
  const { schema, rootSchema, uischema, uischemas, path, enabled, visible } =
    props;
  const array = useArrayControl(props, schema.title);

  // Every item shares one layout.
  const itemUiSchema = useMemo(
    () =>
      findUISchema(
        uischemas ?? [],
        schema,
        uischema.scope,
        path,
        "VerticalLayout",
        uischema as ControlElement,
        rootSchema
      ),
    [uischemas, schema, uischema, path, rootSchema]
  );

  if (!visible) return null;

  return (
    <ArrayShell control={props} array={array}>
      {array.items.map((_, index) => (
        <div key={index} role="group" aria-label={array.itemName(index)}>
          <Card>
            {enabled && (
              <Card.Header $justify="end">
                <ItemActions control={props} array={array} index={index} />
              </Card.Header>
            )}
            {/* Straight in the card, not a Card.Panel: the panel's fill would
                sit behind the inputs' own fill. */}
            <div>{dispatchItem(props, index, itemUiSchema)}</div>
          </Card>
        </div>
      ))}
    </ArrayShell>
  );
}

/** Arrays whose items are objects. */
export const atomicObjectArrayControlTester: RankedTester = rankWith(
  3,
  arrayOf((items) => hasType(items, "object"))
);

export const AtomicObjectArrayControlRenderer = withJsonFormsArrayControlProps(
  AtomicObjectArrayControl
);
