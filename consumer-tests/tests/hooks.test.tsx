import { act, renderHook } from "@testing-library/react";
import { useBool } from "@atomicjolt/hooks";

describe("@atomicjolt/hooks", () => {
  it("useBool toggles", () => {
    const { result } = renderHook(() => useBool(false));

    act(() => result.current[1]());

    expect(result.current[0]).toBe(true);
  });
});
