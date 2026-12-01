<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Project development rules

- Use the root-level app/ directory and Next.js App Router conventions. Never create a src/ directory.
- Keep TypeScript strict, avoid unnecessary any types, and use Server Components by default.
- Reuse shared components and centralized brand tokens. Maintain responsive layouts and accessible markup and controls.
- Follow SEO best practices. Keep company details in central configuration and publish verified content only.
- Preserve existing working functionality and avoid unnecessary dependencies.
- Keep secrets in server-only environment variables and out of source control.
- Run ESLint, TypeScript, and the production build after changes.
