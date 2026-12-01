import {
  LayoutProps,
  RankedTester,
  rankWith,
  uiTypeIs,
  VerticalLayout,
} from "@jsonforms/core";
import { withJsonFormsLayoutProps } from "@jsonforms/react";
import { AtomicLayoutRenderer } from "./AtomicLayoutRenderer.js";

export function AtomicVerticalLayout(props: LayoutProps) {
  const { uischema, ...rest } = props;
  return (
    <AtomicLayoutRenderer
      {...rest}
      elements={(uischema as VerticalLayout).elements}
      direction="column"
    />
  );
}

export const atomicVerticalLayoutTester: RankedTester = rankWith(
  1,
  uiTypeIs("VerticalLayout"),
);

export default withJsonFormsLayoutProps(AtomicVerticalLayout);
