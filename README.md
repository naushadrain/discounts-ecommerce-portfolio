# Discounts Corporate Website

This Next.js App Router project builds the Discounts Pvt. Ltd. portfolio as static HTML, CSS, JavaScript, and navigation payloads in `out/`.

## Deploy on Render

| Setting | Value |
| --- | --- |
| Service Type | Static Site |
| Branch | `main` |
| Root Directory | Leave empty (repository root) |
| Build Command | `npm ci && npm run build` |
| Publish Directory | `out` |
| Auto Deploy | Enabled |

Set `NEXT_PUBLIC_SITE_URL` in Render to the site's public HTTPS origin (the custom domain or assigned Render URL) before building. Each build writes canonical URLs, Open Graph URLs, structured data, robots.txt, and sitemap.xml for that origin. Without a valid public origin, production builds disallow indexing and omit canonical URLs and sitemap entries. Pending pages retain their noindex metadata.

Render serves nested routes from their own directories and uses the exported `404.html` for missing pages. Leave SPA catch-all rewrites unset. Changes to content and public environment variables take effect on the next build.

## Local development and verification

1. Run `npm ci` to install the locked dependencies.
2. Copy `.env.example` to `.env.local` to configure local development.
3. Run `npm run dev` and open http://localhost:3000.

To verify a production export, run:

```sh
npm run lint
npm run build
npx tsc --noEmit
npm start
```

The preview serves `out/` at http://localhost:3000. On Windows, use `npm.cmd` and `npx.cmd` if PowerShell blocks the scripts.

## Content and submissions

Service, product, and industry detail pages are built from the local catalogs and navigation destinations. Blog, careers, and portfolio export their index even when their catalogs are empty. Internal blog insight links, job openings, and projects generate detail pages when entries are published.

Contact and quote currently display informational pages. To accept submissions, they need forms connected to an external service that validates requests and handles delivery or storage. The static host has no submission handler.

Set `NEXT_PUBLIC_NEWSLETTER_URL` to enable the existing newsletter form. The endpoint must accept a JSON POST containing an `email` field and return HTTP 204 or a successful JSON response with `{"success": true}`. For cross-origin submissions, allow the site's origin, POST, and the Content-Type header in CORS. Keep provider credentials on the external backend. All `NEXT_PUBLIC_*` values are public. The optional `NEXT_PUBLIC_API_URL` is unused by the current pages.

## Project guides

- [Architecture and file map](docs/architecture.md)
- [Design system](docs/design-system.md)
- [Development and configuration](docs/development-guide.md)

The legacy Fly workflow can be run manually. Its Docker image also serves the static export on port 3000.
