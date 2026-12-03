import preview from "#.storybook/preview";
import { Form } from "../components/Form.js";
import {
  DOCS_URL,
  describe,
  FormsDocsPage,
  useStorySubmit,
  withSubmittedValues,
} from "./FormStory.js";

const meta = preview.meta({
  title: "Composed Fields",
  decorators: [withSubmittedValues],
  parameters: {
    docs: {
      page: FormsDocsPage,
      description: {
        component:
          "Every input comes in two styles. All-in-one inputs (`Form.TextInput`) take `label`, " +
          "`message` and show errors themselves. Composed fields (`Form.TextField`) let you " +
          "arrange `Form.Label`, `Form.Input`, `Form.Message` and `Form.ErrorMessage` yourself. " +
          `See [Components](${DOCS_URL}/Components).`,
      },
    },
  },
});

export const SideBySide = meta.story({
  render: function Render() {
    return (
      <Form onSubmit={useStorySubmit()}>
        <Form.TextInput
          name="allInOne"
          label="All-in-one"
          message="Form.TextInput"
          isRequired="This field is required"
        />
        <Form.TextField name="composed" isRequired="This field is required">
          <Form.Label>Composed</Form.Label>
          <Form.Message>
            Form.TextField, with the message above the input
          </Form.Message>
          <Form.Input />
          <Form.ErrorMessage />
        </Form.TextField>
        <Form.SubmitButton>Submit</Form.SubmitButton>
      </Form>
    );
  },
  parameters: {
    docs: describe(
      "The same required field both ways. Submit empty: inside a composed field, `<Form.ErrorMessage />` with no children shows the field's validation message."
    ),
  },
});

export const CustomErrorText = meta.story({
  render: function Render() {
    return (
      <Form onSubmit={useStorySubmit()}>
        <Form.NumberField
          name="seats"
          isRequired="Seats is required"
          minValue={{ value: 1, message: "At least 1" }}
        >
          <Form.Label>Seats</Form.Label>
          <Form.Input />
          <Form.ErrorMessage>
            Enter how many seats you need (1 or more)
          </Form.ErrorMessage>
        </Form.NumberField>
        <Form.SubmitButton>Submit</Form.SubmitButton>
      </Form>
    );
  },
  parameters: {
    docs: describe(
      "Children of `Form.ErrorMessage` replace the validation message."
    ),
  },
});
