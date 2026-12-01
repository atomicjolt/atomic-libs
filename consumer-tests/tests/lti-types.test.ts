import { MESSAGE_TYPE, MessageTypes } from "@atomicjolt/lti-types";

describe("@atomicjolt/lti-types", () => {
  it("exports claim constants and enums", () => {
    expect(MESSAGE_TYPE).toBe("https://purl.imsglobal.org/spec/lti/claim/message_type");
    expect(MessageTypes.LtiResourceLinkRequest).toBe("LtiResourceLinkRequest");
  });
});
