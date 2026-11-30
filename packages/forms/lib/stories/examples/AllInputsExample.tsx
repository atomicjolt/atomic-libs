import {
  Button,
  ChipGroupField,
  ComboInput,
  DateField,
  ListBox,
  MaterialIcon,
  Popover,
  SelectField,
} from "@atomicjolt/atomic-elements";
import { Form } from "@atomicjolt/forms";

export function AllInputsExample({ onSubmit }: { onSubmit: (data: object) => void }) {
  return (
    <Form onSubmit={onSubmit} defaultValues={{ plan: "free" }}>
      <Form.TextInput name="name" label="Text input" />
      <Form.TextAreaInput name="bio" label="Text area" />
      <Form.NumberInput name="age" label="Number input" />
      <Form.SearchInput name="search" label="Search input" />
      <Form.CheckBox name="terms">Checkbox</Form.CheckBox>
      <Form.ToggleSwitch name="newsletter">Toggle switch</Form.ToggleSwitch>
      <Form.RadioGroup name="plan" label="Radio group">
        <Form.Radio value="free">Free</Form.Radio>
        <Form.Radio value="pro">Pro</Form.Radio>
      </Form.RadioGroup>
      <Form.CustomSelect name="role" label="Custom select" placeholder="Choose a role">
        <Form.Item id="teacher">Teacher</Form.Item>
        <Form.Item id="student">Student</Form.Item>
      </Form.CustomSelect>
      <Form.ComboBox name="country" label="Combo box">
        <Form.Item id="ca">Canada</Form.Item>
        <Form.Item id="mx">Mexico</Form.Item>
        <Form.Item id="us">United States</Form.Item>
      </Form.ComboBox>
      <Form.MultiSelect name="topics" label="Multi select">
        <Form.Item id="news">News</Form.Item>
        <Form.Item id="sports">Sports</Form.Item>
        <Form.Item id="music">Music</Form.Item>
      </Form.MultiSelect>
      <Form.ChipGroup name="interests" label="Chip group">
        <Form.Item id="art">Art</Form.Item>
        <Form.Item id="science">Science</Form.Item>
      </Form.ChipGroup>
      <Form.DatePicker name="startDate" label="Date picker" />
      <Form.DateInput name="birthday" label="Date input" />
      <Form.TimeInput name="meetingTime" label="Time input" />
      <Form.FileInput name="avatar" label="File input" acceptedFileTypes={["image/*"]} />

      {/* Composed fields: arrange the parts yourself */}
      <Form.DateField name="dueDate">
        <Form.Label>Date field</Form.Label>
        <ComboInput padding="both">
          <DateField.Segments>
            {(_, index) => <DateField.Segment key={index} index={index} />}
          </DateField.Segments>
        </ComboInput>
      </Form.DateField>
      <Form.SelectField name="color">
        <Form.Label>Select field</Form.Label>
        <Button variant="dropdown">
          <SelectField.Value placeholder="Choose a color" />
          <MaterialIcon icon="arrow_drop_down" style={{ marginLeft: "auto" }} />
        </Button>
        <Popover>
          <ListBox>
            <Form.Item id="red">Red</Form.Item>
            <Form.Item id="blue">Blue</Form.Item>
          </ListBox>
        </Popover>
      </Form.SelectField>
      <Form.ChipGroupField name="tags" selectionMode="single">
        <Form.Label>Chip group field</Form.Label>
        <ChipGroupField.List>
          <Form.Item id="bug">Bug</Form.Item>
          <Form.Item id="feature">Feature</Form.Item>
        </ChipGroupField.List>
      </Form.ChipGroupField>

      <Form.SubmitButton>Submit</Form.SubmitButton>
    </Form>
  );
}
