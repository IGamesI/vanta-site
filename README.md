# VANTA website

VANTA is a Windows workspace for people who already run local models through Ollama and want those models to work with project files under their review. The site uses a static Next.js export with VANTA’s own screenshots. The Windows installer is served from this repository’s GitHub Releases.

## Development

Run `npm ci`, `npm run dev`, and `npm run build` with Node.js 24. Run `node scripts/check-export.mjs` to validate the output. The public build lives in `out/`.

## Deployment

The canonical site is `https://vanta.iigroup.workers.dev`. `npm run deploy` publishes the static build to Cloudflare Workers. The same export can be published to Cloudflare Pages as a mirror.

The GitHub workflow verifies every push to main and each pull request. To let it deploy, give it the `CLOUDFLARE_ACCOUNT_ID` repository variable and the `CLOUDFLARE_API_TOKEN` secret with the minimum permissions for the Worker and optional Pages project. Set `CLOUDFLARE_PAGES_PROJECT` to enable the mirror. Cloudflare Workers Builds can also own automatic deployment, leaving GitHub Actions to validate the export.

`GOOGLE_SITE_VERIFICATION` and `CLOUDFLARE_WEB_ANALYTICS_TOKEN` are optional public build settings. Add the values from the respective dashboards to the deployment’s variables.

For a new desktop release, publish `VANTA-Setup.exe` and its SHA-256 checksum as GitHub release assets, then update the version, size, URL, and checksum in `app/site.js`.

Rebuild the product film with `npm run render:showcase`. The shipped MP4 and captions are in `public/videos/`.
