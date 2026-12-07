# scwrap-template

A [Scwrap](https://scwrap.dev) instance and its Scrapers in one repository. `alchemy.run.ts` declares the instance with `@scwrap/instance`; every file in `scrapers/` is a Release that `alchemy deploy` builds and deploys on it.

```sh
pnpm install
export CLOUDFLARE_ACCOUNT_ID=<account id> CLOUDFLARE_API_TOKEN=<token>
pnpm deploy --stage acme
```

The token, options and upgrades: [Installation](https://scwrap.dev/getting-started/installation).
