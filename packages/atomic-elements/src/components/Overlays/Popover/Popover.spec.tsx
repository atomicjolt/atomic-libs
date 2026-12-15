import React from "react";
import { act, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Popover } from ".";
import { Button } from "../../Buttons/Button";
import { OverlayTrigger } from "../OverlayTrigger";
import { IconMenu } from "../../Dropdowns/IconMenu";
import { Item } from "../../Collection";

describe("Popover", () => {
  it("stays transparent until React Aria has placed it, then shows", async () => {
    render(
      <OverlayTrigger>
        <Button>Trigger</Button>
        <Popover variant="popup">Content</Popover>
      </OverlayTrigger>
    );

    act(() => screen.getByText("Trigger").click());

    const popover = screen.getByText("Content").closest(".aje-popover")!;
    expect(popover).not.toHaveAttribute("data-positioned");
    await waitFor(() => expect(popover).toHaveAttribute("data-positioned"));
  });

  it("lets a menu focus its first item as it opens", async () => {
    render(
      <IconMenu aria-label="Options">
        <Item id="edit">Edit</Item>
        <Item id="delete">Delete</Item>
      </IconMenu>
    );

    act(() => screen.getByRole("button", { name: "Options" }).click());

    await waitFor(() => expect(screen.getByRole("menuitem", { name: "Edit" })).toHaveFocus());
  });
});
