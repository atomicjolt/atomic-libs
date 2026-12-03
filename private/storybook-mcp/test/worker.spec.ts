import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import worker from "../src/index";
import {
  MANIFEST_TTL_MS,
  clearManifestCache,
  fetchManifest,
} from "../src/manifests";

const STORYBOOK_URL = "https://storybook.test/sb/";
const env = { STORYBOOK_URL };

// A trimmed copy of a real Storybook build's manifests, with only Button.
const FIXTURES = new URL("./fixtures/storybook/", import.meta.url);

/** Stubs fetch() to serve the fixture Storybook at STORYBOOK_URL. */
function serveFixtureStorybook() {
  const fetchMock = vi.fn(async (input: string | URL | Request) => {
    const url = typeof input === "string" ? input : "url" in input ? input.url : input.href;
    if (!url.startsWith(STORYBOOK_URL)) {
      return new Response("Not found", { status: 404 });
    }
    try {
      const file = new URL("./" + url.slice(STORYBOOK_URL.length), FIXTURES);
      return new Response(await readFile(fileURLToPath(file.href)));
    } catch {
      return new Response("Not found", { status: 404 });
    }
  });
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

/** Sends one MCP JSON-RPC request to the worker and returns the response. */
async function mcpRequest(method: string, params: Record<string, unknown> = {}) {
  const response = await worker.fetch(
    new Request("https://mcp.test/mcp", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        accept: "application/json, text/event-stream",
      },
      body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }),
    }),
    env
  );
  expect(response.status).toBe(200);
  // The response is a server-sent event: "event: message\ndata: {...}".
  const data = (await response.text())
    .split("\n")
    .find((line) => line.startsWith("data: "));
  return JSON.parse(data!.slice("data: ".length));
}

beforeEach(() => {
  clearManifestCache();
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("worker", () => {
  it("lists the Storybook docs tools", async () => {
    serveFixtureStorybook();

    const { result } = await mcpRequest("tools/list");

    expect(result.tools.map((tool: { name: string }) => tool.name)).toEqual(
      expect.arrayContaining(["docs-list", "docs-show", "docs-show-story"])
    );
  });

  it("returns a component's docs and props from the manifests", async () => {
    serveFixtureStorybook();

    const { result } = await mcpRequest("tools/call", {
      name: "docs-show",
      arguments: { id: "elements-actions-button" },
    });

    const text = result.content[0].text;
    expect(text).toContain("# Button");
    expect(text).toContain("loadingComplete?: boolean");
  });

  it("describes the server at /", async () => {
    const response = await worker.fetch(new Request("https://mcp.test/"), env);

    expect(response.status).toBe(200);
    expect(await response.text()).toContain("/mcp");
  });

  it("only exports the handler from the entry module", async () => {
    // Cloudflare refuses to start a Worker whose entry module exports
    // anything other than handlers.
    const entry = await import("../src/index");

    expect(Object.keys(entry)).toEqual(["default"]);
  });

  it("returns 404 for other paths", async () => {
    const response = await worker.fetch(
      new Request("https://mcp.test/manifests/components.json"),
      env
    );

    expect(response.status).toBe(404);
  });
});

describe("fetchManifest", () => {
  const PATH = "./manifests/components.json";

  it("fetches a file relative to the Storybook URL", async () => {
    const fetchMock = serveFixtureStorybook();

    const body = await fetchManifest(STORYBOOK_URL, PATH);

    expect(fetchMock).toHaveBeenCalledWith(`${STORYBOOK_URL}manifests/components.json`);
    expect(JSON.parse(body).components).toHaveProperty("elements-actions-button");
  });

  it("uses the cached copy until it expires", async () => {
    const fetchMock = serveFixtureStorybook();

    await fetchManifest(STORYBOOK_URL, PATH, 0);
    await fetchManifest(STORYBOOK_URL, PATH, MANIFEST_TTL_MS - 1);
    expect(fetchMock).toHaveBeenCalledTimes(1);

    await fetchManifest(STORYBOOK_URL, PATH, MANIFEST_TTL_MS);
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("falls back to the last good copy when a refetch fails", async () => {
    serveFixtureStorybook();
    const first = await fetchManifest(STORYBOOK_URL, PATH, 0);

    vi.stubGlobal("fetch", vi.fn(async () => new Response("Oops", { status: 503 })));
    const second = await fetchManifest(STORYBOOK_URL, PATH, MANIFEST_TTL_MS);

    expect(second).toBe(first);
  });

  it("throws when a file can't be loaded and nothing is cached", async () => {
    serveFixtureStorybook();

    await expect(fetchManifest(STORYBOOK_URL, "./missing.json")).rejects.toThrow(
      "HTTP 404"
    );
  });

  it("refuses paths outside the Storybook", async () => {
    const fetchMock = serveFixtureStorybook();

    await expect(
      fetchManifest(STORYBOOK_URL, "//other.example/manifests/components.json")
    ).rejects.toThrow("outside");
    await expect(fetchManifest(STORYBOOK_URL, "../../secret.json")).rejects.toThrow(
      "outside"
    );
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
