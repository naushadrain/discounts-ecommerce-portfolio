# Discounts Corporate Website

Phase 01 of the corporate portfolio for Discounts Pvt. Ltd. This Next.js App Router project includes the site shell, route placeholders, and confirmed company service categories.

## Local development

1. Run `npm ci` when dependencies are missing or the lockfile changes.
2. Copy `.env.example` to `.env.local` if you need to configure the site or API URL.
3. Run `npm run dev` and open http://localhost:3000.

On Windows, use `npm.cmd` and `npx.cmd` if PowerShell blocks the scripts.

## Validation

```sh
npx eslint .
npx tsc --noEmit
npm run build
```

## Project guides

- [Architecture and file map](docs/architecture.md)
- [Design system](docs/design-system.md)
- [Development and configuration](docs/development-guide.md)
