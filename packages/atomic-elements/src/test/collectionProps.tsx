import React from "react";
import { describe, test, expect, vi } from "vitest";
import { act, render, screen } from "@testing-library/react";
import { Item, Section } from "../components/Collection";

/** Props are spread loosely: collections take different props. */
export type CollectionTestProps = Record<string, any>;

export interface CollectionTestOptions {
  /** Renders the collection with the given props, `children` and `items`
   * among them, spread onto it. */
  render: (props: CollectionTestProps) => React.ReactElement;
  /** The ARIA role of the collection's items, e.g. `menuitem` or `option`. */
  itemRole: string;
  /** Shows the collection once rendered, e.g. by pressing the trigger of a
   * collection in a popover. */
  open?: () => Promise<void> | void;
  /** A class the collection always puts on its root element. Leave out when
   * the root's `className` and `style` are tested elsewhere, e.g. by
   * `describeFieldStyleProps` for a field. */
  rootClass?: string;
  /** Whether the root's `className` and `style` functions get `isFocused`,
   * true when focus is on the collection or one of its items. */
  rootFocusValues?: boolean;
  /** A class the collection always puts on each item's root element. */
  itemClass: string;
  /** Whether the item's `className`, `style` and `children` functions get
   * `isFocused`, true when the item has focus. Default: true. */
  itemFocusValues?: boolean;
  /** A class the collection always puts on each section's root element.
   * Leave out for collections without sections. */
  sectionClass?: string;
}

/** The one element outside a collection's <template> with this class.
 * Searches the whole document, as collections may render in a popover. */
function only(className: string): HTMLElement {
  const found = Array.from(
    document.querySelectorAll<HTMLElement>(`.${className}`)
  ).filter((el) => !el.closest("template"));
  expect(found).toHaveLength(1);
  return found[0];
}

/**
 * Tests that a collection takes `Item` and `Section` children in all the forms
 * React allows (conditional, mapped, in fragments, from other components, or
 * as a function of `items`), and that the collection, its items and its
 * sections take `className` and `style` as values or functions and put them on
 * their root elements, next to their own classes. Call it at the top level of
 * the component's spec.
 *
 * @example
 * describeCollectionProps({
 *   render: (props) => <Menu aria-label="Menu" {...props} />,
 *   itemRole: "menuitem",
 *   rootClass: "aje-menu",
 *   rootFocusValues: true,
 *   itemClass: "aje-menu__item",
 *   sectionClass: "aje-menu__section",
 * });
 */
export function describeCollectionProps(options: CollectionTestOptions) {
  const { itemRole, rootClass, itemClass, sectionClass } = options;
  const itemFocusValues = options.itemFocusValues ?? true;

  async function renderCollection(props: CollectionTestProps) {
    const result = render(options.render(props));
    await act(async () => {
      await options.open?.();
    });
    return result;
  }

  const itemTexts = () =>
    screen.getAllByRole(itemRole).map((el) => el.textContent);

  describe("Item and Section children", () => {
    test("renders static items", async () => {
      await renderCollection({
        children: [<Item key="1">One</Item>, <Item key="2">Two</Item>],
      });
      expect(itemTexts()).toEqual(["One", "Two"]);
    });

    test("skips items rendered conditionally as false, null or undefined", async () => {
      await renderCollection({
        children: (
          <>
            <Item>One</Item>
            {false}
            {null}
            {undefined}
            <Item>Two</Item>
          </>
        ),
      });
      expect(itemTexts()).toEqual(["One", "Two"]);
    });

    test("renders mapped arrays and fragments", async () => {
      await renderCollection({
        children: (
          <>
            {["One", "Two"].map((text) => (
              <Item key={text}>{text}</Item>
            ))}
            <>
              <Item>Three</Item>
            </>
          </>
        ),
      });
      expect(itemTexts()).toEqual(["One", "Two", "Three"]);
    });

    test("renders items from another component", async () => {
      const Wrapper = ({ text }: { text: string }) => <Item>{text}</Item>;
      await renderCollection({
        children: (
          <>
            <Wrapper text="One" />
            <Item>Two</Item>
          </>
        ),
      });
      expect(itemTexts()).toEqual(["One", "Two"]);
    });

    test("renders items with a function of each item", async () => {
      await renderCollection({
        items: [
          { id: "a", name: "One" },
          { id: "b", name: "Two" },
        ],
        children: (item: { id: string; name: string }) => (
          <Item id={item.id}>{item.name}</Item>
        ),
      });
      expect(itemTexts()).toEqual(["One", "Two"]);
    });

    if (sectionClass) {
      test("renders static sections with conditional items", async () => {
        await renderCollection({
          children: (
            <>
              <Section title="First">
                <Item>One</Item>
                {false && <Item>Hidden</Item>}
                <>
                  <Item>Two</Item>
                </>
              </Section>
              <Section title="Second">
                <Item>Three</Item>
              </Section>
            </>
          ),
        });
        expect(screen.getByText("First")).toBeInTheDocument();
        expect(screen.getByText("Second")).toBeInTheDocument();
        expect(itemTexts()).toEqual(["One", "Two", "Three"]);
      });

      test("renders sections and their items with functions", async () => {
        await renderCollection({
          items: [
            {
              id: "first",
              title: "First",
              children: [{ id: "a", name: "One" }],
            },
            {
              id: "second",
              title: "Second",
              children: [{ id: "b", name: "Two" }],
            },
          ],
          children: (section: {
            id: string;
            title: string;
            children: { id: string; name: string }[];
          }) => (
            <Section
              id={section.id}
              title={section.title}
              items={section.children}
            >
              {(item) => <Item id={item.id}>{item.name}</Item>}
            </Section>
          ),
        });
        expect(screen.getByText("First")).toBeInTheDocument();
        expect(screen.getByText("Second")).toBeInTheDocument();
        expect(itemTexts()).toEqual(["One", "Two"]);
      });
    }
  });

  if (rootClass)
    describe("className and style", () => {
      const items = [<Item key="1">One</Item>];

      test("a string className is added to the root", async () => {
        await renderCollection({ className: "custom", children: items });
        expect(only("custom")).toHaveClass(rootClass);
      });

      test("a classnames array or object is resolved", async () => {
        await renderCollection({
          className: ["from-array", { "from-object": true, off: false }],
          children: items,
        });
        const root = only("from-array");
        expect(root).toHaveClass("from-object", rootClass);
        expect(root).not.toHaveClass("off");
      });

      test("a style object is applied to the root", async () => {
        await renderCollection({
          className: "custom",
          style: { outlineColor: "blue" },
          children: items,
        });
        expect(only("custom").style.outlineColor).toBe("blue");
      });

      test("a function className is called and its result added", async () => {
        const className = vi.fn(() => "fn");
        await renderCollection({ className, children: items });
        expect(only("fn")).toHaveClass(rootClass);
        expect(className).toHaveBeenCalled();
      });

      if (options.rootFocusValues) {
        test("function className and style get isFocused", async () => {
          await renderCollection({
            className: ({ isFocused }: { isFocused: boolean }) => [
              "fn",
              { "has-focus": isFocused },
            ],
            style: ({ isFocused }: { isFocused: boolean }) => ({
              outlineColor: isFocused ? "red" : "green",
            }),
            children: items,
          });
          act(() => (document.activeElement as HTMLElement | null)?.blur());
          expect(only("fn")).not.toHaveClass("has-focus");
          expect(only("fn").style.outlineColor).toBe("green");

          act(() => screen.getByRole(itemRole).focus());
          expect(only("fn")).toHaveClass("has-focus");
          expect(only("fn").style.outlineColor).toBe("red");
        });
      }
    });

  describe("Item className and style", () => {
    const renderItem = (props: CollectionTestProps) =>
      renderCollection({ children: <Item {...props}>One</Item> });

    test("a string className is added to the item", async () => {
      await renderItem({ className: "custom" });
      expect(only("custom")).toHaveClass(itemClass);
    });

    test("a classnames array or object is resolved", async () => {
      await renderItem({
        className: ["from-array", { "from-object": true, off: false }],
      });
      const item = only("from-array");
      expect(item).toHaveClass("from-object", itemClass);
      expect(item).not.toHaveClass("off");
    });

    test("a style object is applied to the item", async () => {
      await renderItem({
        className: "custom",
        style: { outlineColor: "blue" },
      });
      expect(only("custom").style.outlineColor).toBe("blue");
    });

    test("a function className is called and its result added", async () => {
      const className = vi.fn(() => "fn");
      await renderItem({ className });
      expect(only("fn")).toHaveClass(itemClass);
      expect(className).toHaveBeenCalled();
    });

    test("a children function is called and its result rendered", async () => {
      const children = vi.fn(() => "From function");
      await renderCollection({
        children: <Item textValue="One">{children}</Item>,
      });
      expect(screen.getByRole(itemRole)).toHaveTextContent("From function");
      expect(children).toHaveBeenCalled();
    });

    if (itemFocusValues)
      test("function className and style get isFocused", async () => {
        await renderItem({
          className: ({ isFocused }: { isFocused: boolean }) => [
            "fn",
            { "has-focus": isFocused },
          ],
          style: ({ isFocused }: { isFocused: boolean }) => ({
            outlineColor: isFocused ? "red" : "green",
          }),
        });
        act(() => (document.activeElement as HTMLElement | null)?.blur());
        expect(only("fn")).not.toHaveClass("has-focus");
        expect(only("fn").style.outlineColor).toBe("green");

        act(() => only("fn").focus());
        expect(only("fn")).toHaveClass("has-focus");
        expect(only("fn").style.outlineColor).toBe("red");
      });

    if (itemFocusValues)
      test("a children function gets isFocused", async () => {
        await renderCollection({
          children: (
            <Item textValue="One">
              {({ isFocused }: { isFocused: boolean }) =>
                isFocused ? "Focused" : "Not focused"
              }
            </Item>
          ),
        });
        act(() => (document.activeElement as HTMLElement | null)?.blur());
        expect(screen.getByRole(itemRole)).toHaveTextContent("Not focused");

        act(() => screen.getByRole(itemRole).focus());
        expect(screen.getByRole(itemRole)).toHaveTextContent("Focused");
      });
  });

  if (sectionClass) {
    describe("Section className and style", () => {
      const renderSection = (props: CollectionTestProps) =>
        renderCollection({
          children: (
            <Section title="Section" {...props}>
              <Item>One</Item>
            </Section>
          ),
        });

      test("a string className is added to the section", async () => {
        await renderSection({ className: "custom" });
        expect(only("custom")).toHaveClass(sectionClass);
      });

      test("a classnames array or object is resolved", async () => {
        await renderSection({
          className: ["from-array", { "from-object": true, off: false }],
        });
        const section = only("from-array");
        expect(section).toHaveClass("from-object", sectionClass);
        expect(section).not.toHaveClass("off");
      });

      test("a style object is applied to the section", async () => {
        await renderSection({
          className: "custom",
          style: { outlineColor: "blue" },
        });
        expect(only("custom").style.outlineColor).toBe("blue");
      });
    });
  }
}
