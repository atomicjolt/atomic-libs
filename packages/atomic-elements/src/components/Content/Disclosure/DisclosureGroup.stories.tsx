import preview from "#.storybook/preview";
import { Disclosure, DisclosureGroup } from ".";
import { Flex } from "../../Layout/Flex";
import { RenderPropsArgTypes } from "@sb/helpers";
import { fn } from "storybook/test";

const meta = preview.meta({
  title: "Content/Disclosure/DisclosureGroup",
  component: DisclosureGroup,
  // Each story renders its own children.
  args: {
    children: undefined,
  },
  argTypes: {
    // DisclosureGroup renders no element of its own, so it takes no
    // className or style.
    children: RenderPropsArgTypes.children,
    allowsMultipleExpanded: {
      type: "boolean",
      description: "Allow multiple panels to be expanded at once",
      table: { defaultValue: { summary: "false" } },
    },
    defaultExpandedKeys: {
      control: "multi-select",
      options: ["d1", "d2"],
      description:
        "Keys of the panels that are expanded by default (uncontrolled)",
    },
    expandedKeys: {
      control: "multi-select",
      options: ["d1", "d2"],
      description: "Keys of the panels that are expanded (controlled)",
    },
    onExpandedChange: {
      table: {
        category: "Events",
      },
    },
    isDisabled: {
      type: "boolean",
      description: "Disable all panels",
    },
  },
});

export const Primary = meta.story({
  render: (args) => (
    <DisclosureGroup {...args}>
      <Flex $direction="column" $gap="10px">
        <Disclosure id="d1">
          <Disclosure.Trigger>First Disclosure</Disclosure.Trigger>
          <Disclosure.Panel>
            <p style={{ fontSize: "25px" }}>
              Lorem, ipsum dolor sit amet consectetur adipisicing elit. Eos
              aliquid consequuntur expedita ratione sed ab fugiat laudantium.
              Porro expedita, voluptate aspernatur consequatur inventore
              corporis odio voluptatem quod, corrupti, iste tempora.
            </p>
          </Disclosure.Panel>
        </Disclosure>
        <Disclosure id="d2">
          <Disclosure.Trigger>Second Disclosure</Disclosure.Trigger>
          <Disclosure.Panel>
            <p style={{ fontSize: "25px" }}>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio
              nemo expedita officia quod, nihil molestiae voluptate vel
              laudantium facilis culpa debitis labore obcaecati temporibus ut
              repellendus, ab similique harum accusantium.
            </p>
          </Disclosure.Panel>
        </Disclosure>
      </Flex>
    </DisclosureGroup>
  ),
  args: {
    onExpandedChange: fn(),
  },
});

export const AllowsMultipleExpanded = meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    allowsMultipleExpanded: true,
  },
});

export const DefaultExpandedKeys = meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    defaultExpandedKeys: ["d2"],
  },
});
