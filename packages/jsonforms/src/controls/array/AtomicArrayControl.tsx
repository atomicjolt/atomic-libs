import {
  ArrayControlProps,
  ControlElement,
  hasType,
  RankedTester,
  rankWith,
} from "@jsonforms/core";
import { withJsonFormsArrayControlProps } from "@jsonforms/react";
import { Flex, Group } from "@atomicjolt/atomic-elements";
import {
  arrayOf,
  ArrayShell,
  dispatchItem,
  ItemActions,
  useArrayControl,
} from "./arrayParts.js";

export type { AtomicArrayControlOptions } from "./arrayParts.js";

/**
 * An array of plain values (strings, numbers, a choice per item) as a list:
 * one control per item, with no visible label, and buttons beside it to move
 * it up or down or remove it. Items are named "<label> 1", "<label> 2", ...
 * The array's label is a heading with an add button beside it; a read-only
 * form has no buttons.
 *
 * An array of `enum` / `oneOf` choices renders as a multi-select instead,
 * unless `options.format: "list"` asks for this control. Arrays of objects
 * use `AtomicObjectArrayControl`.
 */
export function AtomicArrayControl(props: ArrayControlProps) {
  const array = useArrayControl(props);
  if (!props.visible) return null;

  return (
    <ArrayShell control={props} array={array}>
      {array.items.map((_, index) => (
        <Flex key={index} $gap="2" $align="start">
          <Group
            aria-label={array.itemName(index)}
            style={{ flex: "1 1 0", minWidth: 0 }}
          >
            <div style={{ flex: "1 1 0", minWidth: 0 }}>
              {dispatchItem(props, index, {
                type: "Control",
                scope: "#",
                label: false,
                options: { props: { "aria-label": array.itemName(index) } },
              } as ControlElement)}
            </div>
          </Group>
          <ItemActions control={props} array={array} index={index} />
        </Flex>
      ))}
    </ArrayShell>
  );
}

/**
 * Arrays whose items aren't objects. Rank 3, so an array of choices goes to
 * the multi-select (rank 5) unless it has `options.format: "list"`.
 */
export const atomicArrayControlTester: RankedTester = rankWith(
  3,
  arrayOf((items) => !hasType(items, "object"))
);

export const AtomicArrayControlRenderer =
  withJsonFormsArrayControlProps(AtomicArrayControl);
