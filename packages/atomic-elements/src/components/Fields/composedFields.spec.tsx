import React from "react";
import { describe, test, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { parseDate } from "@internationalized/date";
import { Popover } from "@components/Overlays/Popover";
import { ListBox } from "@components/Dropdowns/ListBox";
import { Item } from "@components/Collection";
import { Button } from "@components/Buttons/Button";
import { IconButton } from "@components/Buttons/IconButton";
import { Chip } from "@components/Chips/Chip";
import {
  ComboInput,
  DateField,
  Field,
  Input,
  Label,
  NumberField,
  SearchField,
  TextField,
} from ".";
import { SelectField } from "./SelectField";
import { MultiSelectField } from "./MultiSelectField";
import { ComboBoxField } from "./ComboBoxField";
import { ChipGroupField } from "./ChipGroupField";

// Every composed field must follow the same rule: a caller-supplied `id`
// belongs to the field's control (where the label points), and the remaining
// DOM props (data-*, ...) belong to the wrapper. See fieldWrapperDOMProps.

const ID = "the-field";
const TEST_ID = "the-wrapper";
const LABEL = "The label";

const domProps = { id: ID, "data-testid": TEST_ID };

const listBox = (
  <Popover>
    <ListBox>
      <Item>Item 1</Item>
      <Item>Item 2</Item>
    </ListBox>
  </Popover>
);

// [name, render the field as its stories compose it, selector for the control
// that should carry the caller's id]
const cases: [string, () => React.ReactElement, string][] = [
  [
    "Field",
    () => (
      <Field {...domProps}>
        <Label>{LABEL}</Label>
        <Input />
      </Field>
    ),
    "input",
  ],
  [
    "TextField",
    () => (
      <TextField {...domProps}>
        <Label>{LABEL}</Label>
        <Input />
      </TextField>
    ),
    "input",
  ],
  [
    "SearchField",
    () => (
      <SearchField {...domProps}>
        <Label>{LABEL}</Label>
        <ComboInput>
          <Input />
          <IconButton slot="clear" icon="close" />
        </ComboInput>
      </SearchField>
    ),
    "input",
  ],
  [
    "NumberField",
    () => (
      <NumberField {...domProps}>
        <Label>{LABEL}</Label>
        <ComboInput>
          <NumberField.DecrementButton icon="remove" />
          <Input />
          <NumberField.IncrementButton icon="add" />
        </ComboInput>
      </NumberField>
    ),
    "input",
  ],
  [
    "DateField",
    () => (
      <DateField {...domProps} defaultValue={parseDate("2024-01-15")}>
        <Label>{LABEL}</Label>
        <ComboInput>
          <DateField.Segments>
            {(_, index) => <DateField.Segment key={index} index={index} />}
          </DateField.Segments>
        </ComboInput>
      </DateField>
    ),
    "[role=group]",
  ],
  [
    "ComboBoxField",
    () => (
      <ComboBoxField {...domProps}>
        <Label>{LABEL}</Label>
        <ComboInput>
          <Input />
          <IconButton icon="arrow_drop_down" />
        </ComboInput>
        {listBox}
      </ComboBoxField>
    ),
    "input",
  ],
  [
    "SelectField",
    () => (
      <SelectField {...domProps}>
        <Label>{LABEL}</Label>
        <Button variant="dropdown">
          <SelectField.Value />
        </Button>
        {listBox}
      </SelectField>
    ),
    "button",
  ],
  [
    "MultiSelectField",
    () => (
      <MultiSelectField {...domProps}>
        <Label>{LABEL}</Label>
        <Button variant="dropdown">Open</Button>
        {listBox}
      </MultiSelectField>
    ),
    "button",
  ],
  [
    "ChipGroupField",
    () => (
      <ChipGroupField {...domProps}>
        <Label>{LABEL}</Label>
        <ChipGroupField.List>
          <Chip>Chip 1</Chip>
          <Chip>Chip 2</Chip>
        </ChipGroupField.List>
      </ChipGroupField>
    ),
    "[role=grid]",
  ],
];

describe.each(cases)("%s DOM props", (_name, renderField, control) => {
  test("a caller-supplied id is used once, on the control", () => {
    render(renderField());
    const withId = document.querySelectorAll(`#${ID}`);
    expect(withId).toHaveLength(1);
    expect(withId[0].matches(control)).toBe(true);
  });

  test("the label still names the control", () => {
    render(renderField());
    const target = document.querySelector(`${control}[id="${ID}"]`);
    expect(target).not.toBeNull();
    expect(screen.getAllByLabelText(LABEL)).toContain(target);
  });

  test("data-* attributes reach the wrapper", () => {
    render(renderField());
    const target = document.querySelector(`${control}[id="${ID}"]`)!;
    // Collection fields also render their children into a hidden <template>
    // while building the collection; ignore that copy.
    const label = screen
      .getAllByText(LABEL)
      .find((el) => !el.closest("template"))!;
    // React Aria may also forward data-* to the control itself; the wrapper is
    // the tagged element that holds both the label and the control.
    const wrapper = screen
      .getAllByTestId(TEST_ID)
      .find((el) => el.contains(label) && el.contains(target));
    expect(wrapper).toBeDefined();
  });
});
