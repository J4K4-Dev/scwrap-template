# Scwrap collection starter

Deploy one bundle to an existing [Scwrap](https://scwrap.dev) 0.20.0 instance or host your own.

Create a repository from this template. With Node.js 24.18+ and pnpm 11.3.0, run `pnpm install`, `pnpm typecheck` and `pnpm build`. The build writes `bundle.scwrap` without credentials.

[index.ts](index.ts) defines `examples/quotes` and `examples/news/hn-top`. Replace the examples and choose a collection name free on your instance. Each scraper file default-exports a `Deployment.worker` with `module: import.meta.url`. Only workers in the collection ship.

## Choose an instance

- Already have one? Skip Cloudflare and Alchemy. Ask your instance admin for the HTTPS URL and the repository deploy token described below.
- Hosting your own? Follow the [Cloudflare requirements and token setup](https://scwrap.dev/getting-started/installation#requirements). Set `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN` locally and run `pnpm run provision --stage acme`. [Alchemy](alchemy.run.ts) provisions only the instance with `@scwrap/instance`. Save its URL, [read the generated admin token from state](https://scwrap.dev/getting-started/installation#call-the-scraper) and reuse the stage for upgrades.

## Deploy the bundle

1. The admin [registers the repository](https://scwrap.dev/deploy/cli#collections-and-bundles) once with `pnpm exec scwrap sources add my-source github:OWNER/REPO`, using `SCWRAP_INSTANCE_URL` and `SCWRAP_INSTANCE_TOKEN` locally. For a private repository, add `--connection github:my-source` and follow the link.
2. In GitHub Actions settings, save the returned **deploy token** as secret `SCWRAP_DEPLOY_TOKEN` and the HTTPS URL as variable `SCWRAP_URL`. Keep admin and Cloudflare credentials out of CI.
3. Push to `main`. The [workflow](.github/workflows/deploy.yml) replaces the entire installation, removing omitted keys. Pull requests and repositories without `SCWRAP_URL` only typecheck and build.
