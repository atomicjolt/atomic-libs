import preview from "#.storybook/preview";
import { FormatTable } from ".";
import { AriaLabelArgTypes } from "@sb/helpers";

const meta = preview.meta({
  title: "Formatting/FormatTable",
  component: FormatTable,
  argTypes: {
    ...AriaLabelArgTypes,
    fallback: {
      control: "text",
    },
  },
});

export const Primary = meta.story({
  args: {
    "aria-label": "People",
    columns: [
      { key: "name", title: "Name" },
      { key: "age", title: "Age" },
    ],
    value: [
      { key: "alice", name: "Alice", age: 25 },
      { key: "bob", name: "Bob", age: 30 },
    ],
  },
});
