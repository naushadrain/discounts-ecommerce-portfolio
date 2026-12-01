# Development Guide

Use the existing `@/` root alias, kebab-case filenames, and strict TypeScript. Keep route files small and page-specific content separate from shared layout components.

## Environment

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public HTTP(S) site origin. Use the real public origin for production. Loopback and localhost values are ignored in production. |
| `NEXT_PUBLIC_API_URL` | Optional public Laravel API base URL. Leave blank while the site uses local content. |
| `NEXT_PUBLIC_NEWSLETTER_URL` | Optional subscription endpoint. Leave blank to hide the footer form. The endpoint accepts a JSON POST with an `email` field and confirms subscription with HTTP 204 or a successful JSON response containing `{ "success": true }`. Cross-origin endpoints must allow requests from the website origin. |

Both variables are public. Keep secrets in server-only configuration. Without a public production origin, sitemap entries and canonical URLs are omitted. The sitemap lists published static pages and verified service and industry entries. Other placeholder pages have noindex metadata.

## Adding verified content

1. Add entries to the appropriate `data/` collection or connect a typed service in `services/`.
2. Keep IDs and slugs unique and stable within each collection.
3. Update page content and publication status in `config/seo.ts` when content is ready.
4. Add verified company contacts, social URLs, and the approved logo path in `config/site.ts`.
5. Run ESLint, TypeScript, and the production build before handing off.
