import preview from "#.storybook/preview";
import { Field } from ".";
import { Label } from "../Atoms/Label";
import { Input } from "../Atoms/Input";
import { ErrorMessage } from "../Atoms/ErrorMessage";
import { Message } from "../Atoms/Message";
import { FieldStateControls } from "@sb/helpers";

const meta = preview.meta({
  title: "Fields/Field",
  component: Field,
  argTypes: {
    ...FieldStateControls,
    size: {
      table: { defaultValue: { summary: '"medium"' } },
    },
  },
});

export const Default = meta.story({
  args: {
    children: [
      <Label key="label">Label</Label>,
      <Message key="message">Message</Message>,
      <Input key="input" />,
      <ErrorMessage key="error">Error Message</ErrorMessage>,
    ],
  },
});
