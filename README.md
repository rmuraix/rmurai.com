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

Deployed by Cloudflare Workers Builds on push to `main`; config lives in `cloudflare.config.ts` ([docs](https://docs.astro.build/en/guides/deploy/cloudflare/)).

- Build command: `npx cf build`
- Deploy command: `npx cf deploy --prebuilt`
- Manual: `pnpm exec cf login`, then `pnpm run deploy` (use `run`; plain `pnpm deploy` is a pnpm built-in).
