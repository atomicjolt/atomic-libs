import { Argument } from "classnames";
import { DomProps, ExtendedSize, LoadingProps } from "./common";

export interface HelpMessageProps {
  /** Help text shown with the field, such as an expected date format (mm/dd/yy). */
  readonly message?: React.ReactNode;

  /** Error message, shown when the field is invalid (`isInvalid`). */
  readonly error?: React.ReactNode;
}

/** Type for props that are used to provide
 * information to the consumer of a field */
export interface HelpTextProps extends HelpMessageProps {
  /** Label shown with the field. Labels are always Sentence case.
   * Without a visible label, provide `aria-label` or `aria-labelledby`.
   */
  readonly label?: React.ReactNode;
}

/** Props that indicate that status that a field is in */
export interface FieldStatusProps {
  /** Whether the field is disabled and can't be interacted with.
   * @selector [data-disabled]
   */
  readonly isDisabled?: boolean;
  /** Whether the value can be selected but not changed.
   * @selector [data-readonly]
   */
  readonly isReadOnly?: boolean;
  /** Whether a value is required before the form is submitted.
   * @selector [data-required]
   */
  readonly isRequired?: boolean;
  /** Whether the current value is invalid. Shows the error state and the
   * `error` message.
   * @selector [data-invalid]
   * */
  readonly isInvalid?: boolean;
}

export interface FieldDomProps {
  /** Name of the field, submitted with form data. */
  name?: string;
}

/** Props that are used to create a field */
export interface FieldInputProps
  extends DomProps,
    HelpTextProps,
    FieldStatusProps,
    FieldDomProps,
    LoadingProps {
  /** Add classes to the root element of the component.
   * Refer to this for possible values: https://github.com/JedWatson/classnames#readme */
  readonly className?: Argument[] | Argument;
  /** Size of the component */
  readonly size?: ExtendedSize;
}
