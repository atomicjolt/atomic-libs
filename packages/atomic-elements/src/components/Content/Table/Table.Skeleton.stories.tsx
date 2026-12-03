import preview from "#.storybook/preview";
import { Table } from ".";

/** A placeholder with the shape of a table, shown while its data loads. */
const meta = preview.meta({
  title: "Content/Table/Skeleton",
  component: Table.Skeleton,
  parameters: {
    layout: "padded",
  },
  argTypes: {
    columns: {
      control: { type: "number", min: 1 },
      description: "Number of columns in the table",
    },
    rows: {
      control: { type: "number", min: 1 },
      description: "Number of rows in the table",
      table: { defaultValue: { summary: "10" } },
    },
  },
  args: {
    columns: 3,
    "aria-label": "Loading table",
  },
});

/** Ten rows, the default. */
export const Primary = meta.story({});

/** Match the table that will replace it, so the layout doesn't jump when the
 * data arrives. */
export const FewRows = meta.story({
  args: {
    columns: 5,
    rows: 3,
  },
});
