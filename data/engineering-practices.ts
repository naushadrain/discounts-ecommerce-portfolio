export interface Study {
  title: string;
  description: string;
  steps: readonly string[];
}

export const selection: Study = {
  title:"Technology Decisions Driven by Business Requirements",
  description:"Start with a business outcome and one representative user journey. Test the riskiest assumption before choosing the stack.",
  steps:["Define objectives, users and functional requirements","Map complexity, integrations and privacy boundaries","Test responsiveness, accessibility and growth assumptions","Estimate delivery budget and deployment costs","Review maintainability, team skills and operating responsibilities"],
};

export const architectures: readonly Study[] = [
  {title:"Full-stack application",description:"Follow one request from a user action to a durable change. Validate inputs at the API boundary and keep business decisions in domain modules. Containers, logs, monitoring and backups support the application across layers.",steps:["Web, mobile or administration interface","Authenticated API, validation and rate limits","Business modules, jobs and notifications","Database, cache and object storage","Hosting, observability and recovery"]},
  {title:"Multi-tenant SaaS",description:"For school, fleet, healthcare, ERP, CRM or inventory software, distinguish platform operators from organization administrators. Scope every read, write, job and audit event to an authorized tenant. Compare tenant keys, separate schemas, separate databases and dedicated infrastructure against per-tenant backup and restore needs.",steps:["Platform administration and subscriptions","Organization onboarding, features and branding","Tenant administrator, manager and staff","Tenant-scoped authorization","Shared modules, reporting and billing","Isolated records and recovery policy"]},
  {title:"Modular monolith",description:"Sales, inventory, finance, identity and reporting can have explicit interfaces inside one deployable application. A single release and transaction boundary simplify early operations. Revisit the boundary if modules need independent scaling or release ownership.",steps:["Client application","Application API","Independent domain modules","Transactional database"]},
  {title:"Microservices",description:"An API gateway can route requests to separately deployed services. Orders and payments may complete at different times. Plan event delivery, retries, reconciliation and distributed tracing before accepting the operational cost.",steps:["Gateway and identity","Order service and owned data","Order event","Payment and notification services","Correlated logs and reconciliation"]},
  {title:"API-first integration",description:"Agree on versioned contracts, permissions, pagination, error responses and rate limits. Verify webhook authenticity and deduplicate repeated events. Payment, messaging, video and accounting providers each need a documented failure path.",steps:["Client contract","Versioned endpoint","Authorization and validation","Provider adapter","Webhook receipt and reconciliation"]},
  {title:"Event-driven workflows",description:"Publish a durable event after a business change. Consumers record progress independently so a delayed notification cannot reverse an accepted order.",steps:["Domain change","Durable event","Queue","Idempotent consumer","Retry or manual review"]},
  {title:"Data architecture",description:"Choose storage around the records that must change together. Define ownership, indexes, retention and restore checks before introducing replicas or caches.",steps:["Record ownership","Transaction model","Query and index design","Backup","Restore rehearsal"]},
  {title:"Cloud deployment",description:"Separate build credentials from runtime configuration. Compare hosting costs and failure domains, set health checks and keep a compatible previous release available.",steps:["Versioned artifact","Staging check","Release approval","Production service","Monitoring and rollback"]},
];

export const testing = [
  ["Unit","Check a small business rule with boundary values and repeatable fixtures."],
  ["Integration","Exercise a module with its database, queue or service adapter."],
  ["API","Check contracts, credentials, authorization, invalid input and error responses."],
  ["End-to-end","Complete the user journey from entry point to a persisted result."],
  ["Regression","Repeat critical paths after changes to catch newly introduced failures."],
  ["Responsive","Inspect content, controls and overflow on mobile, tablet and desktop."],
  ["Accessibility","Follow keyboard focus, review accessible names and inspect reading order."],
  ["Performance","Measure latency and resource use with representative data and concurrency."],
  ["Security","Check permission boundaries, session lifecycle and dependency health in authorized environments."],
  ["User acceptance","Have the business owner review the agreed acceptance scenarios and record open issues."],
] as const;
export const qualityPractices = [
  ["Code quality","Use clear module boundaries, consistent naming, type checks and documented contracts. Review validation and error paths in each change. Use ESLint, TypeScript or equivalent checks suited to the codebase."],
  ["Automation and manual review","Automate repeatable assertions with tools such as Vitest, PHPUnit or Playwright. Pair them with exploratory reviews for unexpected states, assistive technology and device-specific behavior."],
  ["Release readiness","Review failing checks, unresolved defects, migration and rollback plans. Record acceptance, known limits and responsibility for monitoring before release."],
  ["Application security","Assess authentication, password hashing, session expiry, least privilege and HTTPS. Use parameterized queries, context-aware output encoding, input validation, rate limits and CSRF protection where applicable. Plan secret rotation, dependency updates, audit logging and monitoring."],
  ["Performance and capacity","Measure rendering, image and font delivery first. Examine database indexes, pagination, caching and background processing. Compare CDN delivery, vertical capacity and horizontal scaling under a representative workload."],
] as const;
export const protection = [
  ["Healthcare","Identify who can release and view records. Review consent, confidentiality, audit trails and applicable requirements with the organization."],
  ["Education","Separate student, teacher and guardian permissions. Protect academic records and agree on age-appropriate access and retention."],
  ["Finance","Trace authorizations, approvals and reconciliation. Assess transaction integrity, audit access and applicable requirements during planning."],
  ["SaaS","Scope onboarding, authorization, jobs and backups to the tenant. Test retention, offboarding and recovery boundaries."],
] as const;
