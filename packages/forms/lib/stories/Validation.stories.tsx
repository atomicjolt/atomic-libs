import preview from "#.storybook/preview";
import type { StoryObj } from "@storybook/react";
import { Form } from "../components/Form.js";
import {
  DOCS_URL,
  describe,
  FormsDocsPage,
  useStorySubmit,
  withSubmittedValues,
} from "./FormStory.js";

type Mode = "onSubmit" | "onBlur" | "onChange" | "onTouched" | "all";

const meta = preview.type<{ args: { mode: Mode } }>().meta({
  title: "Validation",
  args: { mode: "onSubmit" },
  argTypes: {
    mode: {
      control: "select",
      options: ["onSubmit", "onBlur", "onChange", "onTouched", "all"],
      description:
        "react-hook-form's `mode`: when fields are validated (and errors appear).",
    },
  },
  decorators: [
    withSubmittedValues,
    // `mode` is read once, when the form is created; remount when it changes.
    (Story, { args }) => <Story key={args.mode as Mode} />,
  ],
  parameters: {
    docs: {
      page: FormsDocsPage,
      description: {
        component:
          "Validation props go on each input. A string `isRequired` is the error message. " +
          "Change `mode` in Controls to see when errors appear. " +
          `Every rule is in the [Validations docs](${DOCS_URL}/Validations).`,
      },
    },
  },
});
type Story = StoryObj<{ mode: Mode }>;

export const Required = meta.story({
  render: function Render({ mode }) {
    return (
      <Form mode={mode} onSubmit={useStorySubmit()}>
        <Form.TextInput
          name="name"
          label="Name"
          isRequired="Name is required"
        />
        <Form.CustomSelect
          name="role"
          label="Role"
          placeholder="Choose a role"
          isRequired="Pick a role"
        >
          <Form.Item id="teacher">Teacher</Form.Item>
          <Form.Item id="student">Student</Form.Item>
        </Form.CustomSelect>
        <Form.CheckBox name="terms" isRequired="You must accept the terms">
          I accept the terms
        </Form.CheckBox>
        <Form.SubmitButton>Submit</Form.SubmitButton>
      </Form>
    );
  },
  parameters: {
    docs: describe(
      "`isRequired` with a message. Submit empty to see the errors."
    ),
  },
});

export const Rules = meta.story({
  render: function Render({ mode }) {
    return (
      <Form mode={mode} onSubmit={useStorySubmit()}>
        <Form.TextInput
          name="username"
          label="Username"
          message="3–16 lowercase letters or numbers"
          minLength={{ value: 3, message: "At least 3 characters" }}
          maxLength={{ value: 16, message: "At most 16 characters" }}
          pattern={{
            value: /^[a-z0-9]*$/,
            message: "Only lowercase letters and numbers",
          }}
        />
        <Form.NumberInput
          name="age"
          label="Age"
          minValue={{ value: 13, message: "You must be 13 or older" }}
          maxValue={{ value: 120, message: "That doesn't look right" }}
        />
        <Form.TextInput
          name="email"
          label="Email"
          validate={(value?: string) =>
            !value ||
            value.endsWith(".edu") ||
            "Use your school email (ending in .edu)"
          }
        />
        <Form.SubmitButton>Submit</Form.SubmitButton>
      </Form>
    );
  },
  parameters: {
    // Print `validate` functions in the snippet instead of a placeholder.
    jsx: { showFunctions: true },
    docs: describe(
      "`minLength`, `maxLength`, `pattern`, `minValue` and `maxValue` take a value and a message. `validate` takes a function that returns `true` or an error message."
    ),
  },
});

export const CrossField = meta.story({
  render: function Render({ mode }) {
    return (
      <Form mode={mode} onSubmit={useStorySubmit()}>
        <Form.TextInput
          name="password"
          label="Password"
          type="password"
          isRequired="Enter a password"
          deps={["confirm"]}
        />
        <Form.TextInput
          name="confirm"
          label="Confirm password"
          type="password"
          validate={(value: string | undefined, values) =>
            value === values.password || "Passwords don't match"
          }
        />
        <Form.SubmitButton>Submit</Form.SubmitButton>
      </Form>
    );
  },
  parameters: {
    jsx: { showFunctions: true },
    docs: describe(
      "`validate` receives every form value as its second argument. `deps` on the password re-validates the confirmation when the password changes."
    ),
  },
});
