import React from "react";
import { describe, test, expect } from "vitest";
import { render } from "@testing-library/react";
import { FieldStatusProps } from "../../types";
import { TextInput } from "./TextInput";
import { NumberInput } from "./NumberInput";
import { TextAreaInput } from "./TextAreaInput";
import { FileInput } from "./FileInput";
import { DateInput } from "./DateAndTimes/DateInput";
import { Select } from "../Dropdowns/Select";

// Field inputs accept className and style as functions of their status.
const className = ({ isInvalid, isDisabled }: FieldStatusProps) =>
  isInvalid ? "is-bad" : isDisabled ? "is-off" : "is-ok";
const style = ({ isInvalid }: FieldStatusProps) => ({
  outlineColor: isInvalid ? "red" : "green",
});

const cases: [string, (p: Partial<FieldStatusProps>) => React.ReactElement][] =
  [
    [
      "TextInput",
      (p) => <TextInput label="L" {...p} {...{ className, style }} />,
    ],
    [
      "NumberInput",
      (p) => <NumberInput label="L" {...p} {...{ className, style }} />,
    ],
    [
      "TextAreaInput",
      (p) => <TextAreaInput label="L" {...p} {...{ className, style }} />,
    ],
    [
      "FileInput",
      (p) => <FileInput label="L" {...p} {...{ className, style }} />,
    ],
    [
      "DateInput",
      (p) => <DateInput label="L" {...p} {...{ className, style }} />,
    ],
    ["Select", (p) => <Select label="L" {...p} {...{ className, style }} />],
  ];

describe.each(cases)("%s render style props", (_, renderInput) => {
  test("resolves className and style against the field status", () => {
    const { container } = render(renderInput({ isInvalid: true }));
    const root = container.querySelector(".is-bad") as HTMLElement;
    expect(root).not.toBeNull();
    expect(root.style.outlineColor).toBe("red");
  });

  test("re-resolves when the status changes", () => {
    const { container } = render(renderInput({ isDisabled: true }));
    expect(container.querySelector(".is-off")).not.toBeNull();
    expect(container.querySelector(".is-bad")).toBeNull();
  });
});
