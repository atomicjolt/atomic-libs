import { NumberInput } from "@atomicjolt/atomic-elements";
import type { NumberInputProps } from "@atomicjolt/atomic-elements";
import { FormInputProps, PatternValidators, SizeValidators } from "../../types.js";
import { useFormField } from "../../hooks/useFormField.js";

export interface FormNumberInputProps
  extends FormInputProps<NumberInputProps, NumberInputProps["value"]>,
    SizeValidators,
    PatternValidators {}

export function FormNumberInput(props: FormNumberInputProps) {
  const { inputProps, fieldProps, ref } = useFormField<
    NumberInputProps,
    NumberInputProps["value"]
  >(props);

  return <NumberInput {...fieldProps} {...inputProps} ref={ref} />;
}
