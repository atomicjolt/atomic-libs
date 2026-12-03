import preview from "#.storybook/preview";
import { fn } from "storybook/test";
import { RenderPropsArgTypes } from "@sb/helpers";
import { Button } from "@components/Buttons/Button";
import { Disclosure } from ".";

const meta = preview.meta({
  title: "Content/Disclosure/Disclosure",
  component: Disclosure,
  argTypes: {
    ...RenderPropsArgTypes,
    isExpanded: {
      control: "boolean",
      description: "Whether the panel is expanded (controlled).",
    },
    defaultExpanded: {
      control: "boolean",
      description: "Whether the panel is expanded initially (uncontrolled).",
    },
    onExpandedChange: {
      table: {
        category: "Events",
      },
    },
  },
});

export const Primary = meta.story({
  render: (args) => (
    <Disclosure {...args}>
      <Disclosure.Trigger>Additional Information</Disclosure.Trigger>
      <Disclosure.Panel>
        <p style={{ fontSize: "2rem" }}>
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Magnam atque
          ea, nisi vero nam libero, quae, quam dicta ratione autem voluptatum
          asperiores blanditiis. Sint delectus perspiciatis accusantium eaque
          nemo inventore! Lorem, ipsum dolor sit amet consectetur adipisicing
          elit. Magnam atque ea, nisi vero nam libero, quae, quam dicta ratione
          autem voluptatum asperiores blanditiis. Sint delectus perspiciatis
          accusantium eaque nemo inventore!
        </p>
      </Disclosure.Panel>
    </Disclosure>
  ),
  args: {
    onExpandedChange: fn(),
  },
});

export const CustomTrigger = meta.story({
  render: (args) => (
    <Disclosure {...args}>
      <Button slot="trigger" variant="secondary">
        Additional Information
      </Button>
      <Disclosure.Panel>
        <p style={{ fontSize: "2rem" }}>
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Magnam atque
          ea, nisi vero nam libero, quae, quam dicta ratione autem voluptatum
          asperiores blanditiis. Sint delectus perspiciatis accusantium eaque
          nemo inventore! Lorem, ipsum dolor sit amet consectetur adipisicing
          elit. Magnam atque ea, nisi vero nam libero, quae, quam dicta ratione
          autem voluptatum asperiores blanditiis. Sint delectus perspiciatis
          accusantium eaque nemo inventore!
        </p>
      </Disclosure.Panel>
    </Disclosure>
  ),
  args: {
    onExpandedChange: fn(),
  },
});

export const TriggerIcons = meta.story({
  render: (args) => (
    <Disclosure {...args}>
      <Disclosure.Trigger
        icons={{
          expanded: "remove",
          collapsed: "add",
        }}
      >
        Additional Information
      </Disclosure.Trigger>
      <Disclosure.Panel>
        <p style={{ fontSize: "2rem" }}>
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Magnam atque
          ea, nisi vero nam libero, quae, quam dicta ratione autem voluptatum
          asperiores blanditiis. Sint delectus perspiciatis accusantium eaque
          nemo inventore! Lorem, ipsum dolor sit amet consectetur adipisicing
          elit. Magnam atque ea, nisi vero nam libero, quae, quam dicta ratione
          autem voluptatum asperiores blanditiis. Sint delectus perspiciatis
          accusantium eaque nemo inventore!
        </p>
      </Disclosure.Panel>
    </Disclosure>
  ),
  args: {
    onExpandedChange: fn(),
  },
});

export const DefaultExpanded = meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    defaultExpanded: true,
  },
});

export const Disabled = meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    isDisabled: true,
  },
});
