import React from "react";
import { describe, test, expect, vi } from "vitest";
import { render } from "@testing-library/react";
import { FieldStatusProps } from "../types";

type Flag = keyof FieldStatusProps;

const ALL_FLAGS: Flag[] = [
  "isInvalid",
  "isDisabled",
  "isReadOnly",
  "isRequired",
];

/** Props are spread loosely: not every component takes every status flag. */
export type FieldStyleTestProps = Record<string, any>;

export interface FieldStyleTestOptions {
  /** A class the component always puts on its root element. */
  rootClass: string;
  /** Renders the component with the given props spread onto it. */
  render: (props: FieldStyleTestProps) => React.ReactElement;
  /** The status flags the component takes. Default: all four. */
  flags?: Flag[];
  /** `[variant, class the variant adds to the root]` for each variant. */
  variants?: [string, string][];
  /** Whether the component has a loading state that renders its root. */
  loading?: boolean;
}

/** The one element outside a collection's <template> with this class. */
function only(container: HTMLElement, className: string): HTMLElement {
  const found = Array.from(
    container.querySelectorAll<HTMLElement>(`.${className}`)
  ).filter((el) => !el.closest("template"));
  expect(found).toHaveLength(1);
  return found[0];
}

/** A className function that names the status flags that are set. */
const flagClassName = (values: FieldStatusProps) =>
  ALL_FLAGS.filter((flag) => values[flag]).map((flag) => `has-${flag}`);

/**
 * Tests that a field or field input takes `className` and `style` as values or
 * as functions of its status, and puts them on its root element, next to its
 * own classes. Call it at the top level of the component's spec.
 *
 * @example
 * describeFieldStyleProps({
 *   rootClass: "aje-input__text",
 *   render: (props) => <TextInput label="Label" {...props} />,
 *   variants: [["floating", "aje-input--floating"]],
 * });
 */
export function describeFieldStyleProps(options: FieldStyleTestOptions) {
  const { rootClass, render: renderField, variants, loading } = options;
  const flags = options.flags ?? ALL_FLAGS;

  describe("className and style", () => {
    test("a string className is added to the root", () => {
      const { container } = render(renderField({ className: "custom" }));
      expect(only(container, "custom")).toHaveClass(rootClass);
    });

    test("a classnames array or object is resolved", () => {
      const { container } = render(
        renderField({
          className: ["from-array", { "from-object": true, off: false }],
        })
      );
      const root = only(container, "from-array");
      expect(root).toHaveClass("from-object", rootClass);
      expect(root).not.toHaveClass("off");
    });

    test("a style object is applied to the root", () => {
      const { container } = render(
        renderField({ className: "custom", style: { outlineColor: "blue" } })
      );
      expect(only(container, "custom").style.outlineColor).toBe("blue");
    });

    test("a function className gets no status flags when none are set", () => {
      const className = vi.fn(flagClassName);
      const { container } = render(
        renderField({
          className: (v: FieldStatusProps) => ["fn", className(v)],
        })
      );
      const root = only(container, "fn");
      expect(root).toHaveClass(rootClass);
      for (const flag of ALL_FLAGS) {
        expect(root).not.toHaveClass(`has-${flag}`);
      }
      expect(className).toHaveBeenCalled();
    });

    test.each(flags)("a function className gets %s", (flag) => {
      const { container } = render(
        renderField({
          [flag]: true,
          className: (v: FieldStatusProps) => ["fn", flagClassName(v)],
        })
      );
      const root = only(container, "fn");
      expect(root).toHaveClass(`has-${flag}`, rootClass);
      for (const other of ALL_FLAGS.filter((f) => f !== flag)) {
        expect(root).not.toHaveClass(`has-${other}`);
      }
    });

    test("a function style gets the status", () => {
      const { container } = render(
        renderField({
          isInvalid: true,
          className: "custom",
          style: ({ isInvalid }: FieldStatusProps) => ({
            outlineColor: isInvalid ? "red" : "green",
          }),
        })
      );
      expect(only(container, "custom").style.outlineColor).toBe("red");
    });

    test("a function className is called again when the status changes", () => {
      const className = (v: FieldStatusProps) => ["fn", flagClassName(v)];
      const { container, rerender } = render(renderField({ className }));
      expect(only(container, "fn")).not.toHaveClass("has-isInvalid");

      rerender(renderField({ className, isInvalid: true }));
      expect(only(container, "fn")).toHaveClass("has-isInvalid");
    });

    if (variants) {
      test.each(variants)(
        "the %s variant keeps its class with a function className",
        (variant, variantClass) => {
          const { container } = render(
            renderField({
              variant,
              isInvalid: true,
              className: (v: FieldStatusProps) => ["fn", flagClassName(v)],
            })
          );
          expect(only(container, "fn")).toHaveClass(
            variantClass,
            "has-isInvalid",
            rootClass
          );
        }
      );
    }

    if (loading) {
      test("while loading, className and style still reach the root", () => {
        const { container } = render(
          renderField({
            isLoading: true,
            loadingLabel: "Loading",
            isInvalid: true,
            className: (v: FieldStatusProps) => ["fn", flagClassName(v)],
            style: { outlineColor: "blue" },
          })
        );
        const root = only(container, "fn");
        expect(root).toHaveClass("has-isInvalid", rootClass);
        expect(root.style.outlineColor).toBe("blue");
      });
    }
  });
}
