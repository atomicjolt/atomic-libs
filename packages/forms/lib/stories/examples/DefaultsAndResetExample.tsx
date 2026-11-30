import { useForm } from "react-hook-form";
import { parseDate, type CalendarDate } from "@internationalized/date";
import { Button } from "@atomicjolt/atomic-elements";
import { Form, FormProvider } from "@atomicjolt/forms";

interface Profile {
  name: string;
  role: string;
  topics: string[];
  startDate: CalendarDate;
  newsletter: boolean;
}

const profile: Profile = {
  name: "Ada Lovelace",
  role: "teacher",
  topics: ["news", "music"],
  startDate: parseDate("2026-01-12"),
  newsletter: true,
};

export function DefaultsAndResetExample({ onSubmit }: { onSubmit: (data: Profile) => void }) {
  // Call useForm yourself (with FormProvider) to use reset, formState, etc.
  const methods = useForm<Profile>({ defaultValues: profile });
  const { isDirty } = methods.formState;

  return (
    <FormProvider {...methods} onSubmit={onSubmit}>
      <Form.TextInput name="name" label="Name" />
      <Form.CustomSelect name="role" label="Role">
        <Form.Item id="teacher">Teacher</Form.Item>
        <Form.Item id="student">Student</Form.Item>
      </Form.CustomSelect>
      <Form.MultiSelect name="topics" label="Topics">
        <Form.Item id="news">News</Form.Item>
        <Form.Item id="sports">Sports</Form.Item>
        <Form.Item id="music">Music</Form.Item>
      </Form.MultiSelect>
      <Form.DatePicker name="startDate" label="Start date" />
      <Form.ToggleSwitch name="newsletter">Newsletter</Form.ToggleSwitch>
      <div style={{ display: "flex", gap: "0.8rem" }}>
        <Form.SubmitButton>Save</Form.SubmitButton>
        <Button variant="secondary" isDisabled={!isDirty} onPress={() => methods.reset()}>
          Reset
        </Button>
      </div>
    </FormProvider>
  );
}
