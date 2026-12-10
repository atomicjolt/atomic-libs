import preview from "#.storybook/preview";
import { loader } from "@styles/theme/component";

import { ThreeDotLoader } from ".";

const meta = preview.meta({
  title: "Feedback/Loading/ThreeDotLoader",
  component: ThreeDotLoader,
  parameters: {
    cssprops: { loader },
  },
  argTypes: {
    isLoading: {
      control: "boolean",
      table: { category: "State" },
    },
    message: {
      control: "text",
    },
  },
});

export const Primary = meta.story({
  args: {
    message: "Spinning up the engines...",
  },
});
