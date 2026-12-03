import preview from "#.storybook/preview";
import { Banner } from ".";
import { banner } from "@styles/theme/component";
import { RenderPropsArgTypes } from "@sb/helpers";

const meta = preview.meta({
  title: "Feedback/Messages/Banner",
  component: Banner,
  subcomponents: {
    "Banner.Content": Banner.Content,
    "Banner.Icon": Banner.Icon,
    "Banner.IconButton": Banner.IconButton,
    "Banner.Button": Banner.Button,
  },
  parameters: {
    cssprops: { banner },
  },
  argTypes: {
    ...RenderPropsArgTypes,
    variant: {
      control: "select",
      options: ["info", "error", "success", "warning"],
    },
  },
});

export const Primary = meta.story({
  args: {
    variant: "info",
    children: <Banner.Content $ml="2">This is a banner</Banner.Content>,
  },
});

export const WithIcon = meta.story({
  args: {
    ...Primary.input.args,
    children: [
      <Banner.Icon key="icon" icon="info" />,
      <Banner.Content key="content">This is a banner</Banner.Content>,
    ],
  },
});

export const WithIconButton = meta.story({
  args: {
    ...Primary.input.args,
    children: [
      <Banner.Icon key="icon" icon="info" />,
      <Banner.Content key="content">This is a banner</Banner.Content>,
      <Banner.IconButton key="action" icon="close" />,
    ],
  },
});

export const WithButton = meta.story({
  args: {
    ...Primary.input.args,
    children: [
      <Banner.Icon key="icon" icon="info" />,
      <Banner.Content key="content">This is a banner</Banner.Content>,
      <Banner.Button key="action">Click Me</Banner.Button>,
    ],
  },
});
