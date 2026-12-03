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
- Detail routes await Next.js route parameters. Active service, industry and product profiles are prerendered. Unknown and unpublished detail entries display the not-found page.
- `lib/api-client.ts` holds optional Axios setup. Future Laravel adapters can map responses to the interfaces in `types/content.ts` inside `services/`.
- Empty folders are reserved for future phases and are tracked with `.gitkeep`.

## Healthcare solution publishing

The static `/healthcare` page introduces the development capabilities. The existing `/products/[slug]` route exports active healthcare profiles using `SolutionDetail` and renders business profiles with `BusinessDetail`. The product catalog includes those profiles. Publication on the marketing site and commercial product availability are separate fields.

1. Add a unique slug, title, summary and existing icon key to `healthcareDirectory` in `data/navigation-destinations.ts`. The shorter `healthcare` collection supplies the approved homepage and menu selection. The catalog link exposes the full list. Add a slug to `unpublishedHealthcareSlugs` to withdraw its static route.
2. Add the matching record in `data/healthcare-solutions.ts`. Follow `HealthcareContent` in `types/healthcare.ts` for modules, user roles, workflows, interfaces, integration candidates, deliverables and status. Array order controls display order. Use `Solution Concept` for unverified offerings. Reserve `Available Product` for an approved, launched product.
3. Add the matching lightweight SVG under `public/images/healthcare/<slug>.svg`. Use a 520 × 306 viewBox or adapt the preview dimensions. Use synthetic interface states and meaningful alternative text. The shared preview supplies the visible concept caption. Reusable landing, detail, card, filter, preview and schema components live under `components/sections/healthcare/`.
4. Edit solution FAQs in its record and general FAQs, audiences, ecosystem groups and delivery stages in `data/healthcare-overview.ts`. Related solution and service slugs reference the typed catalogs. Project IDs must refer to approved portfolio entries with permission for any screenshots.
5. The landing metadata lives in `config/seo.ts`. Each active solution generates its title, description, canonical, social metadata, Service schema and breadcrumbs. Set the verified production `NEXT_PUBLIC_SITE_URL` before building to generate absolute canonicals and sitemap entries.

Describe standards, device interfaces and payment or insurance connections as options until the organization and integration partner verify them. Obtain approval for claims about licensing, clinical validation, deployment, certification or compliance. Never place patient records, credentials, identifiers or private documents in the marketing catalog.

A future Laravel adapter can supply the serializable solution model at build time. Validate CMS slugs, relationships and publication state before exporting. Quotation links already carry `industry=healthcare` or `solution=<slug>`; the quote page resolves those values against the published catalog and displays the selected context. Clinical and operational transactions belong outside this public module.

## Industries and business software

- Add an industry destination in `data/navigation-destinations.ts` and its matching profile in `data/industries.ts`. The directory supplies titles, icons and menu order. The profile supplies audience, challenges, recommendations, integrations and FAQs. Active records generate `/industries/<slug>/`.
- Add a business slug to `types/enterprise.ts` and a matching record in `data/business-solutions.ts`. Choose a category from `productCategories`. Healthcare entries share the catalog through `data/products.ts` and use the Healthcare Technology filter. Set `isActive` for publication and `isFeatured` for the featured showcase.
- Use Solution Concept or Custom Development for proposed work. In Development requires confirmed ongoing work. Available Product requires verified availability. Add five to eight specific questions and answers to each profile.
- Give each module a title, description and list of capabilities. The module explorer uses these fields for keyboard-accessible tabs and sample interface previews. The ordered workflows field supplies the public process diagram.
- Set related product and service slugs on the industry. Business product pages derive their industry links from those recommendations. Supply related products on each business profile and reference only active destinations.
- Place the product or industry SVG at `public/images/products/<slug>.svg` or `public/images/industries/<slug>.svg`. Use synthetic records and check the generated alternative text against the artwork. Optional additional product images use gallery entries with src and alt fields.
- Both landing pages use `config/seo.ts`. Detail metadata comes from the profile and the canonical slug. The export includes active products and industries in the sitemap when a valid production origin is configured. Map previously published business slugs in `productAliases` to preserve incoming links.
- Industry recommendations can carry both industry and solution slugs to the quote page. Only matching published names are displayed. Online submission requires a future intake integration.
- A Laravel CMS adapter can return the serializable fields defined in `types/enterprise.ts` at build time. Validate slugs, publication status, referenced assets and relationships before generating routes. Rebuild the static export after publishing changes.

## Portfolio and case studies

The existing optional catch-all under `app/(website)/portfolio` serves the index and one canonical detail page per published slug. The Case Studies overview filters the same records by industry and technology and links to those details. Both routes use the existing static export. Unknown, nested, draft and archived slugs have no detail page.

1. Add a record in `data/projects.ts` using `ProjectProfile` in `types/project.ts`. A concept brief can reuse the existing solution catalog for workflow, modules and capabilities. Enter its original editorial description, proposed technology choices and architecture separately. For verified projects supply a full profile in the records array. Keep the slug stable.
2. Choose a primary category and optional secondary categories from the shared category list. Set the industry, technologies and published relationship slugs. Set `isFeatured` and `displayOrder` to curate the portfolio. The homepage and existing verified-work sections receive only completed client work.
3. Use Draft while reviewing. Confirm ownership for internal products, active development for ongoing projects, an actual artifact for prototypes, and implementation evidence for completed client work. Use Solution Concept for proposals. To publish, set both `publicationStatus` to Published and `isPublished` to true. To archive, set Archived and clear the flag, remove the project's private assets from public hosting and rebuild.
4. Store approved public media in `public/images/projects/<slug>/`. Include device type, dimensions, captions and alt text. Set cover, hero, gallery and social images as appropriate. Review and sanitize pixels, filenames and metadata before adding media to public assets. Keep draft screenshots and private evidence outside the public directory and client bundles.
5. Include optional client names and logos only with disclosure permission. Each verified metric needs a source approved for public display, a measurement context and a value. Testimonials have their own permission flag. Publish only approved public links. Concepts show intended benefits and proposed technologies.
6. Configure index metadata in `config/seo.ts` and detail metadata on the record. Set the verified public site origin before building to emit absolute canonicals, social images and sitemap entries. Quote links carry the published project slug. Rebuild after publication changes.
7. A future Laravel adapter should select published records server-side, validate classifications and relationship slugs, project only approved fields into the public model, and keep private files in access-controlled storage. The static frontend requires no live API.

## Technologies and engineering guides

The static Technologies index includes eight catalog groups. Six published engineering categories generate detail routes under `/technologies/[slug]/`. Testing and collaboration remain catalog filters. Four standalone guides cover architecture, delivery, quality assurance and engagement.

- Add tools to the groups in `data/technologies.ts`. Supply a stable identifier, display name, official website, use case and description. Add an SVG name only for a local, licensed asset. Name-only cards support tools without approved artwork. The local logo set comes from Devicon v2.17.0, with its license in `public/images/technologies/LICENSE.txt`.
- Publish repository evidence only for the specific use it demonstrates. Verified Capability entries state that evidence on the card. Available for Project Evaluation describes a candidate. Under Evaluation describes an assessment in progress. Company-wide homepage endorsements use a separate approval list.
- Configure category visibility, selection criteria, diagram steps, FAQs and relationships in `data/technology-categories.ts`. The active list supplies static params, links and sitemap paths. Categories reference existing service and product slugs. The catalog and guide pages render on the server. Only search and filter state require client code.
- Update reference architectures, testing practices and data protection in `data/engineering-practices.ts`. Update the eight-stage lifecycle and delivery pipeline in `data/development-process.ts`. Diagram steps render in order with visible labels and an accessible caption.
- Update models and comparison criteria together in `data/engagement-models.ts`. The existing site describes these arrangements. Confirm specific staffing, coverage and terms before making a commitment.
- Set route constants, navigation groups and landing metadata centrally. The quote page accepts published technology category slugs, engagement slugs and supported engineering interests. A valid production origin enables canonicals and sitemap entries.
- A future Laravel adapter can return the serializable technology and category interfaces at build time. Validate publication flags, slugs, official URLs, evidence and local media before exporting. Rebuild the static site when a record changes.

## Team, careers and editorial publishing

The optional catch-all routes for team, careers and blog export their landing pages even when no detail records can be published. Use stable, unique slugs and reserve `internships` in the jobs directory. Rebuild and replace the complete static export when records are approved, withdrawn, closed or expired. Schedule rebuilds for publication dates and vacancy deadlines. Remove withdrawn photographs from public storage.

- Add professional records in `data/team.ts`. Activate, publish and record publication permission before a profile appears. Use only approved professional details and local portraits. Homepage members also require the featured flag.
- Enter confirmed roles in `data/jobs.ts`. Use published Open status and ISO timestamps with explicit time zones. The same selection powers listings, related roles, application paths, sitemap and job schema. Internship openings use the Internship employment type. Define compensation, benefits and deadlines only with authorization.
- Each role selects an approved external site, recruitment email or online intake. Online intake requires the role-specific applicant notice and an approved HTTPS `RECRUITMENT_APPLICATION_ENDPOINT` at build time. This is a public destination: never put credentials in its URL. Without both, no file controls are rendered. Multipart fields include the job slug, applicant details, consent and PDF documents (5 MB per file). The receiver must independently verify vacancy status and deadlines, validate content, scan and privately store files, enforce request limits, restrict access, and implement retention/deletion. Return a successful JSON response with `received: true` only after durable receipt.
- Review the twelve original drafts in `data/blog-drafts.ts`. Articles render typed text, headings, images, tables and code as React nodes. Set Published status, publication date and publication flag only after editorial and reference review. Author IDs must resolve to approved team profiles for public bylines. Empty category and author archives have no export route. Related services and products resolve against active catalogs.
- The configured newsletter receiver must accept email and affirmative consent, record the applicable notice/version and support unsubscribe. Keep service credentials on the backend. Future Laravel adapters should return only approved public fields at build time. Keep private employee files, applicant documents and unpublished media outside public assets.
