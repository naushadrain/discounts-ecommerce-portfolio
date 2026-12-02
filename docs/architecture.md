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

## Healthcare solution publishing

The static `/healthcare` page introduces the development capabilities. The existing `/products/[slug]` route exports active healthcare profiles using `SolutionDetail` and retains the business destination fallback. The product catalog includes those profiles. Publication on the marketing site and commercial product availability are separate fields.

1. Add a unique slug, title, summary and existing icon key to `healthcareDirectory` in `data/navigation-destinations.ts`. The shorter `healthcare` collection supplies the approved homepage and menu selection. The catalog link exposes the full list. Add a slug to `unpublishedHealthcareSlugs` to withdraw its static route.
2. Add the matching record in `data/healthcare-solutions.ts`. Follow `HealthcareContent` in `types/healthcare.ts` for modules, user roles, workflows, interfaces, integration candidates, deliverables and status. Array order controls display order. Use `Solution Concept` for unverified offerings. Reserve `Available Product` for an approved, launched product.
3. Add the matching lightweight SVG under `public/images/healthcare/<slug>.svg`. Use a 520 × 306 viewBox or adapt the preview dimensions. Use synthetic interface states and meaningful alternative text. The shared preview supplies the visible concept caption. Reusable landing, detail, card, filter, preview and schema components live under `components/sections/healthcare/`.
4. Edit solution FAQs in its record and general FAQs, audiences, ecosystem groups and delivery stages in `data/healthcare-overview.ts`. Related solution and service slugs reference the typed catalogs. Project IDs must refer to approved portfolio entries with permission for any screenshots.
5. The landing metadata lives in `config/seo.ts`. Each active solution generates its title, description, canonical, social metadata, Service schema and breadcrumbs. Set the verified production `NEXT_PUBLIC_SITE_URL` before building to generate absolute canonicals and sitemap entries.

Describe standards, device interfaces and payment or insurance connections as options until the organization and integration partner verify them. Obtain approval for claims about licensing, clinical validation, deployment, certification or compliance. Never place patient records, credentials, identifiers or private documents in the marketing catalog.

A future Laravel adapter can supply the serializable solution model at build time. Validate CMS slugs, relationships and publication state before exporting. Quotation links already carry `industry=healthcare` or `solution=<slug>`; the future form should validate those values against the published catalog and preselect the request context. Clinical and operational transactions belong outside this public module.
