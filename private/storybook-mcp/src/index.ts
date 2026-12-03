import { createStorybookMcpHandler } from "@storybook/mcp";
import { fetchManifest } from "./manifests";

// The Worker's entry module. Cloudflare only allows handlers as its exports,
// so helpers live in other modules.

export interface Env {
  /** The published Storybook to read the manifests from. Must end in "/". */
  STORYBOOK_URL: string;
}

const INFO = `Atomic Libs Storybook MCP server.

Connect your AI coding agent to /mcp on this host. Setup instructions:
https://atomicjolt.github.io/atomic-libs/Storybook#storybook-mcp-server
`;

type McpHandler = Awaited<ReturnType<typeof createStorybookMcpHandler>>;
let mcpHandler: Promise<McpHandler> | undefined;

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const { pathname } = new URL(request.url);

    if (pathname === "/") {
      return new Response(INFO, {
        headers: { "content-type": "text/plain; charset=utf-8" },
      });
    }
    if (pathname !== "/mcp") {
      return new Response("Not found", { status: 404 });
    }

    // Created once per Worker instance. `env` is the same for every request
    // to a deployment, so capturing it here is safe.
    mcpHandler ??= createStorybookMcpHandler({
      manifestProvider: (_request, path) =>
        fetchManifest(env.STORYBOOK_URL, path),
    });
    return (await mcpHandler)(request);
  },
};
