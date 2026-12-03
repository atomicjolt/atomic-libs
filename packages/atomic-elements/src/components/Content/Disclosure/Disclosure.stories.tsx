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
  args: {
    onExpandedChange: fn(),
    children: [
      <Disclosure.Trigger key="trigger">
        Additional Information
      </Disclosure.Trigger>,
      <Disclosure.Panel key="panel">
        <p style={{ fontSize: "2rem" }}>
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Magnam atque
          ea, nisi vero nam libero, quae, quam dicta ratione autem voluptatum
          asperiores blanditiis. Sint delectus perspiciatis accusantium eaque
          nemo inventore! Lorem, ipsum dolor sit amet consectetur adipisicing
          elit. Magnam atque ea, nisi vero nam libero, quae, quam dicta ratione
          autem voluptatum asperiores blanditiis. Sint delectus perspiciatis
          accusantium eaque nemo inventore!
        </p>
      </Disclosure.Panel>,
    ],
  },
});

export const CustomTrigger = meta.story({
  args: {
    ...Primary.input.args,
    children: [
      <Button slot="trigger" key="button" variant="secondary">
        Additional Information
      </Button>,
      <Disclosure.Panel key="panel">
        <p style={{ fontSize: "2rem" }}>
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Magnam atque
          ea, nisi vero nam libero, quae, quam dicta ratione autem voluptatum
          asperiores blanditiis. Sint delectus perspiciatis accusantium eaque
          nemo inventore! Lorem, ipsum dolor sit amet consectetur adipisicing
          elit. Magnam atque ea, nisi vero nam libero, quae, quam dicta ratione
          autem voluptatum asperiores blanditiis. Sint delectus perspiciatis
          accusantium eaque nemo inventore!
        </p>
      </Disclosure.Panel>,
    ],
  },
});

export const TriggerIcons = meta.story({
  args: {
    ...Primary.input.args,
    children: [
      <Disclosure.Trigger
        key="trigger"
        icons={{
          expanded: "remove",
          collapsed: "add",
        }}
      >
        Additional Information
      </Disclosure.Trigger>,
      <Disclosure.Panel key="panel">
        <p style={{ fontSize: "2rem" }}>
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Magnam atque
          ea, nisi vero nam libero, quae, quam dicta ratione autem voluptatum
          asperiores blanditiis. Sint delectus perspiciatis accusantium eaque
          nemo inventore! Lorem, ipsum dolor sit amet consectetur adipisicing
          elit. Magnam atque ea, nisi vero nam libero, quae, quam dicta ratione
          autem voluptatum asperiores blanditiis. Sint delectus perspiciatis
          accusantium eaque nemo inventore!
        </p>
      </Disclosure.Panel>,
    ],
  },
});

export const DefaultExpanded = meta.story({
  args: {
    ...Primary.input.args,
    defaultExpanded: true,
  },
});

export const Disabled = meta.story({
  args: {
    ...Primary.input.args,
    isDisabled: true,
  },
});
