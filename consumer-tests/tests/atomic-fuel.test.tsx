import { errorReducer, jwtReducer, modalReducer, settingsReducer } from "@atomicjolt/atomic-fuel";

describe("@atomicjolt/atomic-fuel", () => {
  it("reducers return their initial state", () => {
    for (const reducer of [errorReducer, jwtReducer, modalReducer, settingsReducer]) {
      expect(reducer(undefined, { type: "@@INIT" })).toBeDefined();
    }
  });
});
