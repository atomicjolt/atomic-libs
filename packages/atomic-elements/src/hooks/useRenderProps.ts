import classNames, { Argument } from "classnames";
import React, { useMemo } from "react";
import { ExtendedSize, FieldStatusProps } from "..";

interface UseRenderPropsOptions<T extends {}> {
  readonly componentClassName: Argument;
  readonly className?:
    | Argument
    | Argument[]
    | ((props: T) => Argument | Argument[]);
  readonly style?: React.CSSProperties | ((props: T) => React.CSSProperties);
  readonly children?: React.ReactNode | ((props: T) => React.ReactNode);
  readonly defaultChildren?: React.ReactNode;
  readonly values?: T;
  readonly size?: ExtendedSize;
  readonly variant?: string;
  readonly selectors?: Record<string, boolean | undefined | null>;
}

interface RenderPropsResult {
  readonly className: string;
  readonly children?: React.ReactNode;
  readonly style?: React.CSSProperties;
  readonly [key: string]: any;
}

export function useRenderProps<T extends object>(
  options: UseRenderPropsOptions<T>
): RenderPropsResult {
  const {
    componentClassName,
    className,
    style,
    children,
    defaultChildren,
    size,
    values = {},
    variant,
    selectors,
  } = options;

  return useMemo(() => {
    const actualClassName = classNames(
      componentClassName,
      typeof className === "function" ? className(values as T) : className,
      {
        [`${componentClassName}--${variant}`]: variant,
        [`is-${size}`]: size,
      }
    );

    let actualChildren = children;

    if (typeof children === "function") {
      actualChildren = children(values as T);
    } else if (children === undefined) {
      actualChildren = defaultChildren;
    }

    actualChildren = actualChildren as React.ReactNode;

    const actualSelectors = Object.entries(selectors || {}).reduce(
      (acc, [key, value]) => {
        if (!!value) {
          acc[key] = "true";
        }

        return acc;
      },
      {} as Record<string, string>
    );

    const actualStyle =
      typeof style === "function" ? style(values as T) : style;

    return {
      className: actualClassName,
      children: actualChildren,
      style: actualStyle,
      ...actualSelectors,
    };
  }, [
    componentClassName,
    className,
    style,
    children,
    size,
    defaultChildren,
    values,
    variant,
    selectors,
  ]);
}

export function fieldStatusSelectors(props: Partial<FieldStatusProps>) {
  return {
    "data-disabled": props.isDisabled,
    "data-required": props.isRequired,
    "data-invalid": props.isInvalid,
    "data-readonly": props.isReadOnly,
  };
}

/** The render state of a field input: its status props. */
export function fieldRenderValues(
  props: Partial<FieldStatusProps>
): FieldStatusProps {
  return {
    isDisabled: !!props.isDisabled,
    isInvalid: !!props.isInvalid,
    isReadOnly: !!props.isReadOnly,
    isRequired: !!props.isRequired,
  };
}

interface FieldStyleProps extends Partial<FieldStatusProps> {
  readonly className?:
    | Argument
    | Argument[]
    | ((props: FieldStatusProps) => Argument | Argument[]);
  readonly style?:
    | React.CSSProperties
    | ((props: FieldStatusProps) => React.CSSProperties);
}

/**
 * Resolves a field input's `className` and `style`, given as values or as
 * functions of its status props, to plain values. For an input that passes
 * them on to a styled wrapper: styled-components drops a function
 * `className`.
 */
export function resolveFieldStyleProps(props: FieldStyleProps): {
  className?: string;
  style?: React.CSSProperties;
} {
  const values = fieldRenderValues(props);
  const { className, style } = props;
  return {
    className:
      className === undefined
        ? undefined
        : classNames(
            typeof className === "function" ? className(values) : className
          ),
    style: typeof style === "function" ? style(values) : style,
  };
}
