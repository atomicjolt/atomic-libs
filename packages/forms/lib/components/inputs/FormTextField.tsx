import { TextField } from "@atomicjolt/atomic-elements";
import type { TextFieldProps } from "@atomicjolt/atomic-elements";
import {
  FormInputProps,
  LengthValdiators,
  PatternValidators,
} from "../../types.js";
import { useFormField } from "../../hooks/useFormField.js";
import { withFieldError } from "../FormErrorMessage.js";

export interface FormTextFieldProps
  extends FormInputProps<TextFieldProps, TextFieldProps["value"]>,
    LengthValdiators,
    PatternValidators {}

export function FormTextField(props: FormTextFieldProps) {
  const { fieldProps, inputProps } = useFormField<
    TextFieldProps,
    TextFieldProps["value"]
  >(props);

  return <TextField {...fieldProps}
      // Lets a child <Form.ErrorMessage /> show the validation message.
      children={withFieldError(
        (fieldProps as { children?: unknown }).children,
        (fieldProps as { error?: string }).error
      ) as any} {...inputProps} />;
}
