# Storybook MCP server

A [Cloudflare Worker](https://developers.cloudflare.com/workers/) that serves the Atomic Libs
Storybook as an [MCP server](https://storybook.js.org/docs/ai/mcp/overview), so AI coding agents can
look up components, their props and usage examples.

Not published to npm: it's deployed to Cloudflare. Setup instructions for people connecting an agent are
in the [Storybook docs page](https://atomicjolt.github.io/atomic-libs/Storybook#storybook-mcp-server).

## How it works

- `/mcp` is handled by `createStorybookMcpHandler` from
  [`@storybook/mcp`](https://github.com/storybookjs/storybook/tree/next/code/lib/mcp), which provides
  the MCP protocol and the docs tools: `docs-list`, `docs-show` and `docs-show-story`.
- The tools read the Storybook's manifests (`manifests/components.json`, `manifests/docs.json` and the
  files they reference) from the Storybook that `docs.yml` publishes to GitHub Pages on every push to
  `main` (`STORYBOOK_URL` in `wrangler.jsonc`). So the server stays current without a redeploy.
- Each manifest file is cached for 5 minutes per Worker instance. If GitHub Pages can't be reached, the
  last good copy is used.
- `/` describes the server; every other path returns 404.

Keep `@storybook/mcp` on the same version as `storybook`, since the manifest format can change between
versions.

## Development

From the repo root:

```bash
# Run the Worker locally at http://localhost:8787/mcp (reads the live GitHub Pages manifests)
npm run dev --workspace @atomicjolt/storybook-mcp

# Tests and typecheck
npm run test --workspace @atomicjolt/storybook-mcp
npm run typecheck --workspace @atomicjolt/storybook-mcp

# Check that it bundles (a dry run of the deploy, into dist/)
npm run build --workspace @atomicjolt/storybook-mcp
```

To try the local server with an agent:

```bash
npx mcp-add --name atomic-storybook-local --type http --url "http://localhost:8787/mcp" --scope project
```

## Deploying

`.github/workflows/storybook-mcp.yml` tests and deploys the Worker on pushes to `main` that change this
folder or the lockfile. It can also be run by hand from the Actions tab. It needs these repository
secrets:

- `CLOUDFLARE_API_TOKEN`: an API token with the **Edit Cloudflare Workers** template.
- `CLOUDFLARE_ACCOUNT_ID`: the Cloudflare account to deploy to.

The Worker is served from its `workers.dev` subdomain. To add a custom domain, add a `routes` entry to
`wrangler.jsonc` (see the comment there) and update the URL in the docs.

Note: Cloudflare only allows handlers as exports of the entry module (`src/index.ts`). Put helpers in
other modules.
