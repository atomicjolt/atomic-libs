import React, { forwardRef } from "react";
import {
  Input,
  Item,
  Label,
  Message,
  Radio,
  Section,
} from "@atomicjolt/atomic-elements";

// Thin wrappers around the atomic-elements components that `Form` re-exports,
// so they can be named after how they're used (`Form.Item`) in React DevTools
// and Storybook snippets without renaming the atomic-elements originals.

/**
 * Item and Section are collection elements. Collection components built on
 * react-stately (CustomSelect, ComboBox, ...) never render them: they call the
 * component's static `getCollectionNode` to read the items. Copy it, so the
 * wrappers work there too.
 */
function copyCollectionStatics<T extends object>(target: T, source: object): T {
  const { getCollectionNode } = source as { getCollectionNode?: unknown };
  if (getCollectionNode) {
    Object.assign(target, { getCollectionNode });
  }
  return target;
}

type ItemProps = React.ComponentProps<typeof Item>;
type SectionProps = React.ComponentProps<typeof Section>;

export const FormItem = copyCollectionStatics(
  forwardRef<HTMLElement, ItemProps>(function FormItem(props, ref) {
    return <Item {...props} ref={ref} />;
  }),
  Item
) as typeof Item;

export const FormSection = copyCollectionStatics(
  forwardRef<HTMLElement, SectionProps>(function FormSection(props, ref) {
    return <Section {...props} ref={ref} />;
  }),
  Section
) as typeof Section;

export function FormRadio(props: React.ComponentProps<typeof Radio>) {
  return <Radio {...props} />;
}

type InputProps = React.ComponentProps<typeof Input>;

export const FormInput: React.ForwardRefExoticComponent<
  InputProps & React.RefAttributes<HTMLInputElement>
> = forwardRef<HTMLInputElement, InputProps>(function FormInput(props, ref) {
  return <Input {...props} ref={ref} />;
});

export const FormLabel = forwardRef<
  HTMLLabelElement,
  React.ComponentProps<typeof Label>
>(function FormLabel(props, ref) {
  return <Label {...props} ref={ref} />;
});

export const FormMessage = forwardRef<
  HTMLParagraphElement,
  React.ComponentProps<typeof Message>
>(function FormMessage(props, ref) {
  return <Message {...props} ref={ref} />;
});
