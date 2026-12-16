import React, { forwardRef, useRef } from "react";
import { fieldWrapperDOMProps } from "@utils/fieldWrapperDOMProps";
import { useContextProps } from "@hooks/useContextProps";
import { PressResponder } from "@react-aria/interactions";
import { CollectionBuilder } from "@react-aria/collections";
import { useComboBoxState } from "react-stately";
import { fieldRenderValues, useRenderProps } from "@hooks/useRenderProps";
import { useComboBox } from "@react-aria/combobox";
import { Provider } from "@components/Internal/Provider";
import { useFilter } from "@react-aria/i18n";

import { OverlayTriggerStateContext } from "@components/Overlays/OverlayTrigger/context";
import { PopoverContext } from "@components/Overlays/Popover/Popover.context";
import {
  ListBoxContext,
  ListStateContext,
} from "@components/Dropdowns/ListBox";
import { ButtonContext } from "@components/Buttons/Button/Button.context";
import {
  FieldErrorContext,
  FieldInputContext,
  FieldLabelContext,
  FieldMessageContext,
} from "../contexts";

import {
  ComboBoxFieldInnerProps,
  ComboBoxFieldProps,
} from "./ComboBoxField.types";
import {
  ComboBoxFieldContext,
  ComboBoxFieldStateContext,
} from "./ComboBoxField.context";
import { ComboInputContext } from "../ComboInput";
import { ComboBoxFieldWrapper } from "./ComboBoxField.styles";

/** Provides an implementation for an accessible ComboBox
 * with an associated label, message, and error */
export const ComboBoxField = forwardRef(function ComboBoxField<
  T extends object
>(props: ComboBoxFieldProps<T>, ref: React.Ref<HTMLInputElement>) {
  [props, ref] = useContextProps(ComboBoxFieldContext, props, ref);

  return (
    <CollectionBuilder content={props.children}>
      {(collection) => (
        <ComboBoxFieldInner
          {...props}
          collection={collection}
          comboBoxRef={ref}
        />
      )}
    </CollectionBuilder>
  );
});

function ComboBoxFieldInner<T extends object>(
  props: ComboBoxFieldInnerProps<T>
) {
  const {
    isInvalid,
    isDisabled,
    isRequired,
    isReadOnly,
    isLoading,
    loadingLabel,
    size = "medium",
  } = props;
  const { contains } = useFilter({ sensitivity: "base" });
  const state = useComboBoxState({
    ...props,
    defaultFilter: contains,
    children: undefined,
  });

  const { comboBoxRef: ref } = props;

  const buttonRef = useRef<HTMLButtonElement>(null);
  const inputWrapperRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listBoxRef = useRef<HTMLUListElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);

  const {
    buttonProps,
    inputProps,
    listBoxProps,
    labelProps,
    descriptionProps,
    errorMessageProps,
  } = useComboBox(
    {
      ...props,
      inputRef,
      buttonRef,
      listBoxRef,
      popoverRef,
      label: true,
    },
    state
  );

  const renderProps = useRenderProps({
    componentClassName: "aje-combobox",
    ...props,
    values: fieldRenderValues(props),
    size,
    selectors: {
      "data-disabled": isDisabled,
      "data-readonly": isReadOnly,
      "data-required": isRequired,
      "data-invalid": isInvalid,
      "data-has-value": !!state.inputValue || state.isFocused,
    },
  });

  return (
    <ComboBoxFieldWrapper
      {...renderProps}
      {...fieldWrapperDOMProps(props)}
      ref={ref}
    >
      <Provider
        values={[
          [ComboBoxFieldStateContext.Provider, state],
          [FieldLabelContext.Provider, labelProps],
          [FieldMessageContext.Provider, descriptionProps],
          [FieldErrorContext.Provider, { ...errorMessageProps, isInvalid }],
          [
            FieldInputContext.Provider,
            { ...inputProps, ref: inputRef, isLoading, loadingLabel },
          ],
          [
            ComboInputContext.Provider,
            { inputRef, ref: inputWrapperRef, isLoading, loadingLabel },
          ],
          [OverlayTriggerStateContext.Provider, state],
          [
            PopoverContext.Provider,
            {
              // useComboBox hides everything but the input and popoverRef from
              // assistive tech while open, so popoverRef must be the popover.
              ref: popoverRef,
              triggerRef: inputWrapperRef.current ? inputWrapperRef : inputRef,
              isOpen: state.isOpen,
              variant: "listbox",
              // A ComboBox keeps focus in its own text input while the listbox
              // is open, so its popover must not be modal. `usePopover`'s modal
              // branch calls `ariaHideOutside(..., { shouldUseInert: true })`,
              // which marks everything outside the popover `inert` — including
              // the input that opened it, leaving it impossible to focus or
              // type in. React Aria Components sets this on ComboBox popovers
              // for the same reason.
              isNonModal: true,
            },
          ],
          [ListBoxContext.Provider, listBoxProps],
          [ListStateContext.Provider, state],
          [OverlayTriggerStateContext.Provider, state],
          [
            ButtonContext.Provider,
            {
              ...buttonProps,
              ref: buttonRef,
              size,
              isPressed: state.isOpen,
              isDisabled: isDisabled || isReadOnly,
            },
          ],
        ]}
      >
        {renderProps.children}
      </Provider>
    </ComboBoxFieldWrapper>
  );
}
