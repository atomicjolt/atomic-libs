import preview from "#.storybook/preview";
import {
  AriaLabelArgTypes,
  MultiSelectionArgTypes,
  RenderStylePropsArgTypes,
} from "@sb/helpers";
import { fn } from "storybook/test";
import { listbox } from "@styles/theme/component";
import { ListBox } from ".";
import { Section, Item } from "@components/Collection";

const meta = preview.meta({
  title: "Inputs/Selection/ListBox",
  component: ListBox,
  parameters: {
    cssprops: { listbox },
  },
  // Each story renders its own children.
  args: {
    children: undefined,
  },
  // ListBox's own props don't reach docgen (the forwardRef is cast to a
  // generic component type), so they are documented here.
  argTypes: {
    ...MultiSelectionArgTypes,
    ...AriaLabelArgTypes,
    ...RenderStylePropsArgTypes,
    size: {
      control: "select",
      options: ["small", "medium", "large", "auto", "full"],
      description: "The size of the listbox",
      table: { defaultValue: { summary: '"medium"' } },
    },
    label: {
      control: "text",
      description:
        "Visible label rendered above the listbox. Without one, set `aria-label`.",
    },
    children: {
      control: false,
    },
  },
});

export const Primary = meta.story({
  args: {
    "aria-label": "Categories",
    selectionMode: "single",
    defaultSelectedKeys: ["news"],
    selectionBehavior: "toggle",
    onSelectionChange: fn(),
  },
  render: (args) => (
    <ListBox {...args}>
      <Item key="1" id="news">
        News
      </Item>
      <Item key="2" id="travel">
        Travel
      </Item>
      <Item key="3" id="gaming">
        Gaming
      </Item>
      <Item key="4" id="shopping">
        Shopping
      </Item>
    </ListBox>
  ),
});

export const MultipleSelection = meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    selectionMode: "multiple",
    defaultSelectedKeys: ["news", "gaming"],
  },
});

export const WithSections = meta.story({
  args: {
    ...Primary.input.args,
  },
  render: (args) => (
    <ListBox {...args}>
      <Item key="1" id="news">
        News
      </Item>
      <Item key="2" id="travel">
        Travel
      </Item>
      <Item key="3" id="gaming">
        Gaming
      </Item>
      <Item key="4" id="shopping">
        Shopping
      </Item>
      <Section title="Section Title">
        <Item id={4}>Option 4</Item>
        <Item id={5}>Option 5</Item>
      </Section>
    </ListBox>
  ),
});
