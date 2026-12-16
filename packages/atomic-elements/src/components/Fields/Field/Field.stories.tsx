import preview from "#.storybook/preview";
import { Field } from ".";
import { Label } from "../Atoms/Label";
import { Input } from "../Atoms/Input";
import { ErrorMessage } from "../Atoms/ErrorMessage";
import { Message } from "../Atoms/Message";

const meta = preview.meta({
  title: "Fields/Field",
  component: Field,
  argTypes: {
    size: {
      table: { defaultValue: { summary: '"medium"' } },
    },
  },
});

export const Default = meta.story({
  render: (args) => (
    <Field {...args}>
      <Label>Label</Label>
      <Message>Message</Message>
      <Input />
      <ErrorMessage>Error Message</ErrorMessage>
    </Field>
  ),
});
