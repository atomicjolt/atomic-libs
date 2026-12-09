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
folder or the lockfile. It can also be run by hand from the Actions tab. It deploys to the account set by
`account_id` in `wrangler.jsonc`, and needs one repository secret: `CLOUDFLARE_API_TOKEN`, an account API
token that can deploy only this Worker (see below).

### API token

Use an [account API token](https://developers.cloudflare.com/fundamentals/api/get-started/account-owned-tokens),
not a personal one: it belongs to the account, so it keeps working when the person who made it leaves.
Its value starts with `cfat_`.

Create it in the Cloudflare dashboard under **Manage account → Account API tokens → Create token**
(this needs an account Administrator or Super Administrator), with:

| Scope | Permission | Needed for |
| --- | --- | --- |
| **Specified Workers**: `atomic-storybook-mcp` | **Individual Workers → Editor** | Deploying new versions of the Worker and its settings |
| **Specified Domains**: only the subdomain's zone | **Workers Routes → Edit** | Only once `routes` is set in `wrangler.jsonc` |

The token doesn't need DNS permissions: DNS records are managed in the Terraform repo, not by wrangler.

**The first deploy has to be done by hand.** A token scoped to specific Workers can only update Workers that
already exist, so it can't create this one. Before the workflow first runs, an account admin creates the
Worker from their machine (it goes to the account in `wrangler.jsonc`, even if they belong to several), and
can then scope the token to it:

```bash
npx wrangler login
npm run deploy --workspace @atomicjolt/storybook-mcp
```

[Workers roles and permissions](https://developers.cloudflare.com/workers/authorization/workers/) has the
details.

### Adding a subdomain

The Worker is served from its `workers.dev` subdomain. To also serve it from a subdomain of one of our
zones:

1. In the Terraform repo, add a proxied `AAAA` record for the subdomain pointing to `100::` in that zone's
   `terraform/cloudflare/AtomicJolt/<zone>/<zone>_records.tf`, and apply it.
2. Uncomment and fill in `routes` in `wrangler.jsonc` (see the comment there). Don't use
   `"custom_domain": true`: it makes wrangler create the DNS record itself, outside Terraform.
3. Give the API token the **Workers Routes → Edit** permission above, for that zone, before the deploy
   that adds the route.
4. Update the MCP URL in the docs: the root `README.md`, `docs/docs/Storybook.mdx` and
   `packages/atomic-elements/src/docs/Installation.mdx`.

Note: Cloudflare only allows handlers as exports of the entry module (`src/index.ts`). Put helpers in
other modules.
