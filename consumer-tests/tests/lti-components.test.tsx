import { render, screen } from "@testing-library/react";
import { LtiLaunchCheck } from "@atomicjolt/lti-components";

describe("@atomicjolt/lti-components", () => {
  it("renders children once the launch is verified", () => {
    render(
      <LtiLaunchCheck stateValidation={{ stateVerified: true } as any}>
        <p>Launched</p>
      </LtiLaunchCheck>
    );

    expect(screen.getByText("Launched")).toBeInTheDocument();
  });
});
