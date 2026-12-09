import { describe, expect, test, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { Modal } from ".";
import { ConfirmationModal } from "../ConfirmationModal";
import { ErrorModal } from "../ErrorModal";

describe("Modal", () => {
  test("is a dialog named by its Modal.Title", () => {
    render(
      <Modal isOpen>
        <Modal.Header>
          <Modal.Title>Edit profile</Modal.Title>
        </Modal.Header>
        <Modal.Body>Content</Modal.Body>
      </Modal>
    );
    const dialog = screen.getByRole("dialog", { name: "Edit profile" });
    expect(dialog).toBeTruthy();
  });

  test("takes its name from aria-label when it has no title", () => {
    render(
      <Modal isOpen aria-label="Welcome">
        <p>Custom content</p>
      </Modal>
    );
    expect(screen.getByRole("dialog", { name: "Welcome" })).toBeTruthy();
  });

  test("only Modal.Title names the dialog, not other headings in it", () => {
    render(
      <Modal isOpen>
        <Modal.Title>Settings</Modal.Title>
        <Modal.Body>
          <h3>Notifications</h3>
        </Modal.Body>
      </Modal>
    );
    expect(screen.getByRole("dialog", { name: "Settings" })).toBeTruthy();
  });

  test("ConfirmationModal is named by its title", () => {
    render(
      <ConfirmationModal isOpen title="Delete post?" confirmText="Delete">
        This can't be undone.
      </ConfirmationModal>
    );
    expect(screen.getByRole("dialog", { name: "Delete post?" })).toBeTruthy();
  });

  test("ErrorModal is named by its title", () => {
    render(
      <ErrorModal isOpen title="Something went wrong">
        Try again later.
      </ErrorModal>
    );
    expect(
      screen.getByRole("dialog", { name: "Something went wrong" })
    ).toBeTruthy();
  });

  test.each([
    ["Modal", <Modal isOpen onOpenChange={() => {}} aria-label="Edit" />],
    [
      "ConfirmationModal",
      <ConfirmationModal
        isOpen
        onOpenChange={() => {}}
        title="Delete post?"
        confirmText="Delete"
      >
        This can't be undone.
      </ConfirmationModal>,
    ],
  ])("%s doesn't pass onOpenChange to the DOM", (_name, element) => {
    const error = vi.spyOn(console, "error").mockImplementation(() => {});
    try {
      render(element);
      const dialog = screen.getByRole("dialog");
      expect(dialog.getAttribute("onOpenChange")).toBeNull();
      expect(
        error.mock.calls.some((args) => args.join(" ").includes("onOpenChange"))
      ).toBe(false);
    } finally {
      error.mockRestore();
    }
  });
});
