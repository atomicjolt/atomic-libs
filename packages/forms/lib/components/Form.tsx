import { FieldValues, useForm, UseFormProps } from "react-hook-form";
import {
  FormCheckBox,
  FormCustomSelect,
  FormNumberInput,
  FormSelect,
  FormTextAreaInput,
  FormTextInput,
  FormToggleSwitch,
  FormRadioGroup,
  FormComboBox,
  FormMultiSelect,
  FormTextField,
  FormNumberField,
  FormSearchInput,
  FormSearchField,
  FormDateInput,
  FormDateField,
  FormDatePicker,
  FormTimeInput,
  FormFileInput,
  FormSelectField,
  FormMultiSelectField,
  FormComboBoxField,
  FormChipGroup,
  FormChipGroupField,
} from "./inputs/index.js";
import { FormErrorMessage } from "./FormErrorMessage.js";
import { FormProvider } from "./FormProvider.js";
import {
  FormInput,
  FormItem,
  FormLabel,
  FormMessage,
  FormRadio,
  FormSection,
} from "./aliases.js";
import { SubmitButton } from "./SubmitButton.js";

/** Form Component Props */
export interface FormProps<TFieldValues extends FieldValues>
  extends UseFormProps<TFieldValues> {
  onSubmit: (data: TFieldValues) => void;
  children: React.ReactNode;
}

/** Form Component
 * @description A wrapper component for react-hook-form that provides
 * a context for all form inputs. This component should be used as the
 * top level component for all forms. The properties that this component
 * accepts are the same as the useForm hook from react-hook-form + the onSubmit
 * callback.
 *
 * @param {FormProps} props
 *
 * @example
 *
 * function App() {
 *  return (
 *   <Form onSubmit={(v) => console.log(v)}>
 *     <Form.TextInput name="name" label="Name" required="Name is Required" />
 *   </Form>
 *  );
 * }
 *
 */
export function Form<TFieldValues extends FieldValues = FieldValues>(
  props: FormProps<TFieldValues>
) {
  const { onSubmit, children, ...rest } = props;
  const methods = useForm<TFieldValues>(rest);

  return (
    <FormProvider onSubmit={onSubmit} {...methods}>
      {children}
    </FormProvider>
  );
}

Form.TextInput = FormTextInput;
Form.TextField = FormTextField;
Form.NumberInput = FormNumberInput;
Form.NumberField = FormNumberField;
Form.CheckBox = FormCheckBox;
Form.TextAreaInput = FormTextAreaInput;
Form.ToggleSwitch = FormToggleSwitch;
Form.Select = FormSelect;
Form.CustomSelect = FormCustomSelect;
Form.Item = FormItem;
Form.Section = FormSection;
Form.RadioGroup = FormRadioGroup;
Form.Radio = FormRadio;
Form.ComboBox = FormComboBox;
Form.MultiSelect = FormMultiSelect;
Form.SearchInput = FormSearchInput;
Form.SearchField = FormSearchField;
Form.DateInput = FormDateInput;
Form.DateField = FormDateField;
Form.DatePicker = FormDatePicker;
Form.TimeInput = FormTimeInput;
Form.FileInput = FormFileInput;
Form.SelectField = FormSelectField;
Form.MultiSelectField = FormMultiSelectField;
Form.ComboBoxField = FormComboBoxField;
Form.ChipGroup = FormChipGroup;
Form.ChipGroupField = FormChipGroupField;
Form.SubmitButton = SubmitButton;
Form.Input = FormInput;
Form.Label = FormLabel;
Form.Message = FormMessage;
Form.ErrorMessage = FormErrorMessage;
/** @deprecated Use `Form.Input`. */
Form.FieldInput = FormInput;
/** @deprecated Use `Form.Label`. */
Form.FieldLabel = FormLabel;
/** @deprecated Use `Form.Message`. */
Form.FieldMessage = FormMessage;
/** @deprecated Use `Form.ErrorMessage`. */
Form.FieldErrorMessage = FormErrorMessage;

// Name every Form.* component after how it's used (`Form.TextInput`), for
// React DevTools and Storybook code snippets. The atomic-elements components
// Form re-exports go through thin wrappers (./aliases), so naming them here
// doesn't rename the originals.
const ownComponents: Record<string, unknown> = {
  TextInput: FormTextInput,
  TextField: FormTextField,
  NumberInput: FormNumberInput,
  NumberField: FormNumberField,
  CheckBox: FormCheckBox,
  TextAreaInput: FormTextAreaInput,
  ToggleSwitch: FormToggleSwitch,
  Select: FormSelect,
  CustomSelect: FormCustomSelect,
  RadioGroup: FormRadioGroup,
  ComboBox: FormComboBox,
  MultiSelect: FormMultiSelect,
  SearchInput: FormSearchInput,
  SearchField: FormSearchField,
  DateInput: FormDateInput,
  DateField: FormDateField,
  DatePicker: FormDatePicker,
  TimeInput: FormTimeInput,
  FileInput: FormFileInput,
  SelectField: FormSelectField,
  MultiSelectField: FormMultiSelectField,
  ComboBoxField: FormComboBoxField,
  ChipGroup: FormChipGroup,
  ChipGroupField: FormChipGroupField,
  SubmitButton: SubmitButton,
  ErrorMessage: FormErrorMessage,
  Item: FormItem,
  Section: FormSection,
  Radio: FormRadio,
  Input: FormInput,
  Label: FormLabel,
  Message: FormMessage,
};

for (const [name, component] of Object.entries(ownComponents)) {
  (component as { displayName?: string }).displayName = `Form.${name}`;
}
