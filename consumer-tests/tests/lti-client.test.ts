import { isDeepLinkLaunch } from "@atomicjolt/lti-client";

const MESSAGE_TYPE = "https://purl.imsglobal.org/spec/lti/claim/message_type";

describe("@atomicjolt/lti-client", () => {
  it("reads the launch type from an ID token", () => {
    expect(isDeepLinkLaunch({ [MESSAGE_TYPE]: "LtiDeepLinkingRequest" } as any)).toBe(true);
    expect(isDeepLinkLaunch({ [MESSAGE_TYPE]: "LtiResourceLinkRequest" } as any)).toBe(false);
  });
});
