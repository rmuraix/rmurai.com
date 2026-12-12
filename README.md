# rmurai.com

Portfolio site built with Astro and deployed to Cloudflare.

## Setup

```sh
pnpm install
pnpm dev
```

## Content

- Publications: `src/content/publications/*.yaml`
- Awards: `src/content/awards/*.yaml` (optionally linked to a publication by its file name)
- Collections: `src/content.config.ts`
- Zenn fetcher: `src/lib/zenn.ts`
- Profile copy and links: `src/lib/site.ts`
- Social card source: `docs/og-card.html` -> `public/og.png`

## Deployment

Deployed to Cloudflare Workers with the [`cf` CLI](https://docs.astro.build/en/guides/deploy/cloudflare/); config lives in `cloudflare.config.ts`.

- Manual: `pnpm exec cf login`, then `pnpm run deploy` (use `run`; plain `pnpm deploy` is a pnpm built-in).
- Automatic: pushes to `main` deploy via the `deploy` job in `.github/workflows/ci.yaml`. Set the repository secrets `CLOUDFLARE_API_TOKEN` (Workers Edit permission) and `CLOUDFLARE_ACCOUNT_ID`.
- If the site was previously deployed through Cloudflare's Git integration (Workers Builds), disconnect it in the dashboard to avoid double deploys.
