import { describe, test, expect } from "vitest";
import { render } from "@testing-library/react";
import { parseDate } from "@internationalized/date";
import { DateField } from ".";
import { Label, Message, ErrorMessage, ComboInput } from "../";
import { freezeTime } from "../../../test/freezeTime";
import { describeFieldStyleProps } from "../../../test/fieldStyleProps";

describe("DateField", () => {
  describe("matches snapshots", () => {
    freezeTime();

    test("basic composition", () => {
      const result = render(
        <DateField>
          <Label>Date</Label>
          <ComboInput>
            <DateField.Segments>
              {(_, index) => <DateField.Segment key={index} index={index} />}
            </DateField.Segments>
          </ComboInput>
        </DateField>
      );
      expect(result.asFragment()).toMatchSnapshot();
    });

    test("with value", () => {
      const result = render(
        <DateField value={parseDate("2023-01-15")}>
          <Label>Date</Label>
          <ComboInput>
            <DateField.Segments>
              {(_, index) => <DateField.Segment key={index} index={index} />}
            </DateField.Segments>
          </ComboInput>
        </DateField>
      );
      expect(result.asFragment()).toMatchSnapshot();
    });

    test("with message and error", () => {
      const result = render(
        <DateField isInvalid>
          <Label>Date</Label>
          <Message>Enter your birth date</Message>
          <ComboInput>
            <DateField.Segments>
              {(_, index) => <DateField.Segment key={index} index={index} />}
            </DateField.Segments>
          </ComboInput>
          <ErrorMessage>Please enter a valid date</ErrorMessage>
        </DateField>
      );
      expect(result.asFragment()).toMatchSnapshot();
    });

    test("disabled state", () => {
      const result = render(
        <DateField isDisabled>
          <Label>Date</Label>
          <ComboInput>
            <DateField.Segments>
              {(_, index) => <DateField.Segment key={index} index={index} />}
            </DateField.Segments>
          </ComboInput>
        </DateField>
      );
      expect(result.asFragment()).toMatchSnapshot();
    });

    test("required state", () => {
      const result = render(
        <DateField isRequired>
          <Label>Date</Label>
          <ComboInput>
            <DateField.Segments>
              {(_, index) => <DateField.Segment key={index} index={index} />}
            </DateField.Segments>
          </ComboInput>
        </DateField>
      );
      expect(result.asFragment()).toMatchSnapshot();
    });

    test("with granularity hour", () => {
      const result = render(
        <DateField granularity="hour">
          <Label>Date and Time</Label>
          <ComboInput>
            <DateField.Segments>
              {(_, index) => <DateField.Segment key={index} index={index} />}
            </DateField.Segments>
          </ComboInput>
        </DateField>
      );
      expect(result.asFragment()).toMatchSnapshot();
    });
  });

  test("a caller-supplied id is used once", () => {
    const { container } = render(
      <DateField id="start">
        <Label>Date</Label>
        <ComboInput>
          <DateField.Segments>
            {(_, index) => <DateField.Segment key={index} index={index} />}
          </DateField.Segments>
        </ComboInput>
      </DateField>
    );
    expect(container.querySelectorAll("#start")).toHaveLength(1);
  });

  describe("size", () => {
    const renderDateField = (size?: "full" | "large") =>
      render(
        <DateField size={size}>
          <Label>Date</Label>
          <ComboInput>
            <DateField.Segments>
              {(_, index) => <DateField.Segment key={index} index={index} />}
            </DateField.Segments>
          </ComboInput>
        </DateField>
      );

    test("defaults to medium", () => {
      const { container } = renderDateField();
      expect(container.firstElementChild).toHaveClass("is-medium");
    });

    test.each(["full", "large"] as const)("size=%s overrides it", (size) => {
      const { container } = renderDateField(size);
      expect(container.firstElementChild).toHaveClass(`is-${size}`);
      expect(container.firstElementChild).not.toHaveClass("is-medium");
    });
  });
});

describeFieldStyleProps({
  rootClass: "aje-datefield",
  render: (props) => (
    <DateField {...props}>
      <Label>Label</Label>
      <ComboInput>
        <DateField.Segments>
          {(_, index) => <DateField.Segment key={index} index={index} />}
        </DateField.Segments>
      </ComboInput>
    </DateField>
  ),
});
