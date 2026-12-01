import { describe, test, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Loading } from ".";
import { LoadingStatus } from "../LoadingStatus";

describe("Loading", () => {
  test("puts its id on the wrapper element", () => {
    const { container } = render(
      <Loading id="results" isLoading>
        Content
      </Loading>
    );
    expect(container.querySelector("#results")).not.toBeNull();
  });

  test("announces the default label while loading", () => {
    render(<Loading isLoading>Content</Loading>);
    expect(screen.getByRole("status").textContent).toBe("Loading");
  });

  test("announces a custom loadingLabel while loading", () => {
    render(
      <Loading isLoading loadingLabel="Fetching results">
        Content
      </Loading>
    );
    expect(screen.getByRole("status").textContent).toBe("Fetching results");
  });

  test("passes a custom loadingLabel to the components inside it", () => {
    render(
      <Loading isLoading loadingLabel="Fetching results">
        <LoadingStatus>Content</LoadingStatus>
      </Loading>
    );
    expect(screen.getAllByLabelText("Fetching results").length).toBeGreaterThan(
      0
    );
  });
});
