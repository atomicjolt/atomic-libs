import { AriaDateFieldProps, DateValue } from "@react-aria/datepicker";

import { AriaProps, FieldInputProps } from "../../../../types";
import {
  Label,
  Message,
  ErrorMessage,
  DateField,
  ComboInput,
} from "../../../Fields";
import { useRenderProps, fieldStatusSelectors } from "@hooks/useRenderProps";

export interface DateInputProps<T extends DateValue>
  extends AriaProps<AriaDateFieldProps<T>>,
    FieldInputProps {}

/**
 * A field for typing a date, or a date and time, one segment at a time.
 * Accepts values from the `@internationalized/date` library. To pick the date
 * from a calendar popup as well, use `DatePicker`.
 */
export function DateInput<T extends DateValue>(props: DateInputProps<T>) {
  const {
    label,
    size = "medium",
    error,
    message,
    isLoading,
    loadingLabel,
    ...dateFieldProps
  } = props;

  const renderProps = useRenderProps({
    componentClassName: "aje-input__date",
    ...props,
    // DateField adds the size class itself; adding it here too would put two
    // size classes on the same element.
    size: undefined,
    selectors: fieldStatusSelectors(props),
  });

  return (
    <DateField
      {...renderProps}
      {...dateFieldProps}
      size={size}
      style={{
        // The props of DateInput can affect the width due to number of segments shown,
        // so we shrink-to-fit the content but keep the default size as a floor.
        width: "fit-content",
        minWidth: "var(--size-x)",
        ...renderProps.style,
      }}
    >
      {label && <Label>{label}</Label>}
      {message && <Message>{message}</Message>}
      <ComboInput
        padding="both"
        isLoading={isLoading}
        loadingLabel={loadingLabel}
      >
        <DateField.Segments>
          {(_, index) => <DateField.Segment key={index} index={index} />}
        </DateField.Segments>
      </ComboInput>
      <ErrorMessage>{error}</ErrorMessage>
    </DateField>
  );
}
