import preview from "#.storybook/preview";
import { FormatTable } from ".";

const meta = preview.meta({
  title: "Formatting/FormatTable",
  component: FormatTable,
  argTypes: {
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
