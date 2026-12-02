# Architecture

The root-level `app/` directory uses the Next.js App Router. The `(website)` group shares the header, footer, and main landmark. Parentheses organize the files without changing the public URLs.

```text
app/
  (website)/
    page.tsx, layout.tsx
    about/, contact/, get-a-quote/, healthcare/, technologies/
    privacy-policy/, terms-and-conditions/
    industries/, products/, services/
      page.tsx and [slug]/page.tsx in each
    blog/, careers/, portfolio/
      [[...slug]]/page.tsx for the index and published detail entries
  layout.tsx, globals.css, loading.tsx, error.tsx, not-found.tsx
  robots.ts, sitemap.ts
components/
  ui/, layout/, shared/, cards/, forms/, providers/
  sections/
    home/, about/, services/, healthcare/, industries/, portfolio/, contact/
config/
constants/
data/
hooks/
lib/
services/
types/
utils/
validations/
styles/
public/
  images/
    hero/, about/, services/, healthcare/, industries/, portfolio/, team/, clients/
  logos/, icons/, illustrations/, documents/
docs/
```

- `config/` owns company details, navigation, starter page copy, and SEO. `constants/routes.ts` defines the public paths.
- `data/` contains typed local content. The service and healthcare entries come from the company brief. Other catalogs await verified entries.
- `components/shared/` contains page scaffolding. `components/ui/` contains shadcn/ui primitives.
- Pages use Server Components by default. Theme controls, the theme provider, and the error recovery control use Client Components.
- Detail routes await Next.js route parameters. Verified services and the healthcare industry are prerendered. Unknown and unpublished detail entries display the not-found page.
- `lib/api-client.ts` holds optional Axios setup. Future Laravel adapters can map responses to the interfaces in `types/content.ts` inside `services/`.
- Empty folders are reserved for future phases and are tracked with `.gitkeep`.
