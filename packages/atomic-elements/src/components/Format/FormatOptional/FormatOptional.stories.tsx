import preview from "#.storybook/preview";
import { StoryObj } from "@storybook/react-vite";
import { FormatOptional } from ".";

const meta = preview.meta({
  title: "Formatting/FormatOptional",
  component: FormatOptional,
  parameters: {
    layout: "centered",
  },
  decorators: [
    (Story) => (
      <div style={{ fontSize: "2rem", fontFamily: "Arial, sans-serif" }}>
        <Story />
      </div>
    ),
  ],
  argTypes: {
    fallback: {
      control: "text",
    },
  },
});

type Story = StoryObj<typeof FormatOptional>;

export const Primary = meta.story({
  args: {
    value: "Hello World",
  },
});

export const Fallback = meta.story({
  args: {
    value: null,
    fallback: "No value",
  },
});

export const CustomizeRender = meta.story({
  args: {
    value: "Hello World",
    children: (v: any) => <strong>{v}</strong>,
  },
  parameters: {
    docs: {
      source: {
        code: `
<FormatOptional value="Hello World">
  {(value) => <strong>{value}</strong>}
</FormatOptional>
`,
      },
    },
  },
});
