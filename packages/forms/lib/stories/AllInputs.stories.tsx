import preview from "#.storybook/preview";
import { AllInputsExample } from "./examples/AllInputsExample.js";
import source from "./examples/AllInputsExample.tsx?raw";
import {
  DOCS_URL,
  exampleSource,
  FormsDocsPage,
  useStorySubmit,
  withSubmittedValues,
} from "./FormStory.js";

const meta = preview.meta({
  title: "All Inputs",
  decorators: [withSubmittedValues],
  parameters: {
    docs: {
      page: FormsDocsPage,
      description: {
        component:
          "Every `Form.*` input in one form. Submit to see what each stores: text and numbers as-is, " +
          "dates and times as `@internationalized/date` values, single selections as a key, " +
          "multiple selections as an array of keys, and files as a `File`. " +
          `See [Components](${DOCS_URL}/Components).`,
      },
    },
  },
});

export const AllInputs = meta.story({
  render: function Render() {
    return <AllInputsExample onSubmit={useStorySubmit()} />;
  },
  parameters: { docs: exampleSource(source) },
});
