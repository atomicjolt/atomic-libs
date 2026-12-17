import { describe, test, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CustomSelect } from ".";
import { Item } from "../../Collection";
import { describeFieldStyleProps } from "../../../test/fieldStyleProps";
import { describeCollectionProps } from "../../../test/collectionProps";

describe("matches snapshots", () => {
  const shared = {
    label: "Custom dropdown label",
    value: "opt1",
    onChange: () => {},
  };

  test("matches default variant", () => {
    const result = render(
      <CustomSelect {...shared}>
        <Item key="opt1">Item 1</Item>
        <Item key="opt2">Item 2</Item>
      </CustomSelect>
    );

    expect(result.asFragment()).toMatchSnapshot();
  });

  // test("matches multi-select enabled", () => {
  //   const result = render(
  //     <CustomSelect {...shared} value={["opt1", "opt2"]}>
  //       <Item key="opt1">Item 1</Item>
  //       <Item key="opt2">Item 2</Item>
  //     </CustomSelect>
  //   );

  //   expect(result.asFragment()).toMatchSnapshot();
  // });

  // TODO: Searching has not been reimplemented
  // test("matches search enabled", () => {
  //   const result = render(
  //     <CustomSelect {...shared} searchable>
  //       <Item key="opt1">Item 1</Item>
  //       <Item key="opt2">Item 2</Item>
  //     </CustomSelect>
  //   );

  //   expect(result.asFragment()).toMatchSnapshot();
  // });

  test("matches floating variant", () => {
    const result = render(
      <CustomSelect variant="floating" {...shared}>
        <Item key="opt1">Item 1</Item>
        <Item key="opt2">Item 2</Item>
      </CustomSelect>
    );

    expect(result.asFragment()).toMatchSnapshot();
  });
});

describeFieldStyleProps({
  rootClass: "aje-select",
  render: (props) => (
    <CustomSelect label="Label" {...props}>
      <Item id="a">Apple</Item>
      <Item id="b">Banana</Item>
    </CustomSelect>
  ),
  variants: [
    ["floating", "aje-select--floating"],
    ["ghost", "aje-select--ghost"],
  ],
  loading: true,
});

describeCollectionProps({
  render: (props) => <CustomSelect label="Fruit" {...props} />,
  open: () => userEvent.click(screen.getByRole("button")),
  itemRole: "option",
  itemClass: "aje-listbox__item",
  sectionClass: "aje-listbox__section",
});
