import preview from "#.storybook/preview";
import { DefaultsAndResetExample } from "./examples/DefaultsAndResetExample.js";
import source from "./examples/DefaultsAndResetExample.tsx?raw";
import {
  DOCS_URL,
  exampleSource,
  FormsDocsPage,
  useStorySubmit,
  withSubmittedValues,
} from "./FormStory.js";

const meta = preview.meta({
  title: "Defaults And Reset",
  decorators: [withSubmittedValues],
  parameters: {
    docs: {
      page: FormsDocsPage,
      description: {
        component:
          "`defaultValues` on `Form` (or `useForm`) fills every input, including dates and selections. " +
          "Call `useForm` yourself and use `FormProvider` when you need `reset` or other form methods " +
          `outside the form's children. See [Usage](${DOCS_URL}/Usage).`,
      },
    },
  },
});

export const DefaultsAndReset = meta.story({
  render: function Render() {
    return <DefaultsAndResetExample onSubmit={useStorySubmit()} />;
  },
  parameters: { docs: exampleSource(source) },
});
