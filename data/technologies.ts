import type { StackTechnology } from "@/types/technology";

type Tool = readonly [slug: string, title: string, website: string, description: string, useCase: string, icon: string | null];
const groups: Readonly<Record<string, readonly Tool[]>> = {
  "Frontend": [
    ["nextjs","Next.js","nextjs.org","Pre-render public pages and compose interactive application routes.","Searchable catalogs","nextjs"],
    ["react","React","react.dev","Compose an interface from stateful, reusable components.","Interactive dashboards","react"],
    ["typescript","TypeScript","www.typescriptlang.org","Check component contracts and data shapes during development.","Typed API clients","typescript"],
    ["tailwindcss","Tailwind CSS","tailwindcss.com","Compose responsive styles around a shared set of design tokens.","Responsive design systems","tailwindcss"],
    ["vuejs","Vue.js","vuejs.org","Build reactive views with declarative templates.","Interactive portals","vuejs"],
  ],
  "Backend": [
    ["laravel","Laravel","laravel.com","Organize PHP application rules, validation and background jobs.","Business workflows","laravel"],
    ["nodejs","Node.js","nodejs.org","Run JavaScript outside the browser for services and tooling.","API gateways","nodejs"],
    ["python","Python","www.python.org","Express data transformations and application logic in a general-purpose language.","Document processing","python"],
    ["fastapi","FastAPI","fastapi.tiangolo.com","Describe typed HTTP endpoints and validate request structures.","Integration services","fastapi"],
  ],
  "Mobile Development": [
    ["flutter","Flutter","flutter.dev","Share UI code across Android and iOS while retaining native integration points.","Patient and rider apps","flutter"],
    ["react-native","React Native","reactnative.dev","Use React to compose screens backed by native platform views.","Mobile commerce","react"],
    ["kotlin","Kotlin","kotlinlang.org","Implement Android features close to platform APIs.","Device integration","kotlin"],
    ["swift","Swift","www.swift.org","Implement native Apple-platform interfaces and application logic.","iOS applications","swift"],
  ],
  "Databases": [
    ["postgresql","PostgreSQL","www.postgresql.org","Enforce relationships and transactional changes in a relational store.","Orders and settlements","postgresql"],
    ["mysql","MySQL","dev.mysql.com/doc/","Store relational records and query indexed business data.","Application records","mysql"],
    ["mongodb","MongoDB","www.mongodb.com","Persist document-shaped records with flexible field structures.","Catalog attributes","mongodb"],
    ["redis","Redis","redis.io","Keep short-lived values near the application with explicit expiry.","Caching and queues","redis"],
    ["sqlite","SQLite","sqlite.org","Embed a transactional database directly in an application.","Offline device storage","sqlite"],
  ],
  "Cloud and DevOps": [
    ["docker","Docker","www.docker.com","Package application dependencies into repeatable container images.","Build and runtime packaging","docker"],
    ["git","Git","git-scm.com","Record source changes and review work across branches.","Release history","git"],
    ["github-actions","GitHub Actions","github.com/features/actions","Run repository workflows in response to changes and release events.","Build validation","githubactions"],
    ["nginx","NGINX","nginx.org","Serve static files or route traffic to application services.","Static hosting","nginx"],
    ["fly-io","Fly.io","fly.io","Configure application machines and regional deployment settings.","Container hosting",null],
  ],
  "AI and Automation": [
    ["openai-api","OpenAI API","platform.openai.com/docs","Evaluate model-assisted workflows with scoped inputs and reviewed outputs.","Document assistance",null],
    ["pytorch","PyTorch","pytorch.org","Build and evaluate models against representative examples.","Classification experiments","pytorch"],
    ["qdrant","Qdrant","qdrant.tech","Retrieve similar vectors using application-defined filters.","Permission-aware retrieval",null],
  ],
  "Testing and Quality Assurance": [
    ["eslint","ESLint","eslint.org","Check source code against a repeatable set of rules.","Static analysis","eslint"],
    ["playwright","Playwright","playwright.dev","Exercise browser workflows and assert user-visible behavior.","End-to-end checks","playwright"],
    ["vitest","Vitest","vitest.dev","Validate units and components with repeatable test fixtures.","Regression checks","vitest"],
  ],
  "Design and Collaboration": [
    ["figma","Figma","www.figma.com","Review interface layouts and prototype decisions together.","Design reviews","figma"],
    ["github","GitHub","github.com","Discuss changes alongside source revisions and review decisions.","Pull requests","github"],
  ],
};

const repositoryEvidence: Readonly<Record<string,string>> = {
  "nextjs": "This website uses the App Router and a static export.",
  "react": "The website renders React server and client components.",
  "typescript": "Strict TypeScript checks the website source.",
  "tailwindcss": "The website compiles Tailwind utility styles.",
  "docker": "The repository defines a multi-stage Docker build.",
  "nginx": "The deployment image configures NGINX to serve the static export.",
  "eslint": "The project runs ESLint as a source check."
};
// Supply publication, relationships and assessment details for individual records here.
const editorial: Readonly<Partial<Record<string, Pick<Partial<StackTechnology>,
  "isPublished" | "capabilityStatus" | "benefits" | "relatedTechnologyIds" | "relatedServiceSlugs" | "relatedProjectSlugs">>>> = {
  nextjs: {relatedTechnologyIds:["react","typescript"],relatedServiceSlugs:["web-development"]},
  laravel: {relatedTechnologyIds:["mysql","postgresql"],relatedServiceSlugs:["api-development"]},
};
export const technologyCatalog: readonly StackTechnology[] = Object.entries(groups).flatMap(([category, tools]) =>
  tools.map(([slug,title,website,description,useCase,icon], index): StackTechnology => ({
    id:slug, slug, title, category, description, officialWebsite:"https://" + website, useCases:[useCase],
    logo:icon ? {src:"/images/technologies/" + icon + ".svg", alt:title + " logo", width:40, height:40} : undefined,
    capabilityStatus: repositoryEvidence[slug] ? "Verified Capability" : "Available for Project Evaluation",
    evidence:repositoryEvidence[slug], isFeatured:["nextjs","laravel","postgresql","docker"].includes(slug),
    displayOrder:index + 1, isPublished:true, ...editorial[slug],
  }))
).filter(t => t.isPublished);

// Company-wide endorsements for the approved homepage require separate editorial approval.
const companyApprovedIds: readonly string[] = [];
export const technologies = technologyCatalog.filter(t => companyApprovedIds.includes(t.id));
