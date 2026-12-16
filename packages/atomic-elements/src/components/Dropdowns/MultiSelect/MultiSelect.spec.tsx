import { render } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { MultiSelect } from ".";
import { Item } from "../../Collection";
import { describeFieldStyleProps } from "../../../test/fieldStyleProps";

describe("MultiSelect", () => {
  test("matches default variant", () => {
    const res = render(<MultiSelect label="label" />);
    expect(res.asFragment()).toMatchSnapshot();
  });

  test("matches floating variant", () => {
    const res = render(<MultiSelect label="label" variant="floating" />);
    expect(res.asFragment()).toMatchSnapshot();
  });
});

describeFieldStyleProps({
  rootClass: "aje-multiselect",
  render: (props) => (
    <MultiSelect label="Label" {...props}>
      <Item id="a">Apple</Item>
      <Item id="b">Banana</Item>
    </MultiSelect>
  ),
  variants: [["floating", "aje-multiselect--floating"]],
  loading: true,
});
