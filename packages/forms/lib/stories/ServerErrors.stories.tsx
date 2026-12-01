import type { Meta, StoryObj } from "@storybook/react";
import { ServerErrorsExample } from "./examples/ServerErrorsExample.js";
import source from "./examples/ServerErrorsExample.tsx?raw";
import { DOCS_URL, exampleSource, FormsDocsPage, useStorySubmit, withSubmittedValues } from "./FormStory.js";

const meta: Meta = {
  title: "Server Errors",
  decorators: [withSubmittedValues],
  parameters: {
    docs: {
      page: FormsDocsPage,
      description: {
        component:
          "Errors from your API go on fields with `setError`, and clear when the field is edited " +
          "and re-validated. Try the username `admin`, which this fake API says is taken. " +
          `See [Usage](${DOCS_URL}/Usage).`,
      },
    },
  },
};

export default meta;

export const ServerErrors: StoryObj = {
  render: function Render() {
    return <ServerErrorsExample onSubmit={useStorySubmit()} />;
  },
  parameters: { docs: exampleSource(source) },
};
