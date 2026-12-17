import { describe, test, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { IconMenu } from ".";
import { Item } from "../../Collection";
import { describeCollectionProps } from "../../../test/collectionProps";

describe("IconMenu", () => {
  test("applies buttonVariant to the trigger button", () => {
    render(
      <IconMenu aria-label="More options" buttonVariant="ghost">
        <Item key="edit">Edit</Item>
      </IconMenu>
    );
    const trigger = screen.getByRole("button", { name: "More options" });
    expect(trigger.className).toContain("aje-btn--ghost");
  });
});

describeCollectionProps({
  render: (props) => <IconMenu aria-label="More options" {...props} />,
  open: () =>
    userEvent.click(screen.getByRole("button", { name: "More options" })),
  itemRole: "menuitem",
  rootClass: "aje-menu",
  rootFocusValues: true,
  itemClass: "aje-menu__item",
  sectionClass: "aje-menu__section",
});
