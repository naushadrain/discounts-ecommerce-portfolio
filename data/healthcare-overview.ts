export const audiences = [
  ["Hospitals", "Coordinate admissions, wards and departmental requests around one encounter."],
  ["Medical colleges", "Plan supervised access for teaching teams across departments."],
  ["Clinics", "Bring reception, visit queues, billing and follow-up into the same daily workflow."],
  ["Individual doctors", "Publish availability and manage consultation documentation."],
  ["Diagnostic laboratories", "Track sample custody, review and authorized report release."],
  ["Pharmacies", "Connect pharmacist review with batch inventory and fulfillment."],
  ["Healthcare startups", "Prototype a bounded patient or staff journey before a wider rollout."],
  ["Health insurance organizations", "Scope eligibility exchange and claim documentation with providers."],
  ["Medical equipment suppliers", "Connect approved catalogs, procurement requests and deliveries."],
  ["Public health organizations", "Define permitted reporting fields, access and aggregation rules."],
] as const;

export const ecosystem = [
  ["Care access", ["Patient Application", "Doctor Application"]],
  ["Clinical operations", ["Hospital Management", "Electronic Medical Records"]],
  ["Orders and reports", ["Pharmacy Management", "Laboratory Management"]],
  ["Business operations", ["Billing and Insurance", "Healthcare Administration"]],
  ["Information exchange", ["Reporting and Analytics", "Integration APIs"]],
] as const;

export const integrationGroups = [
  ["Clinical sources", ["Hospital information systems", "Electronic medical records", "Laboratory systems", "Pharmacy systems"]],
  ["Exchange services", ["Video consultation infrastructure", "Notification services", "Medical device integrations"]],
  ["Business destinations", ["Payment gateways", "Insurance systems", "Reporting platforms"]],
] as const;

export const technologyOptions = [
  ["Frontend", "React, Next.js, TypeScript, Tailwind CSS"], ["Backend", "Laravel, Node.js, Express.js, Python"],
  ["Mobile", "Flutter, React Native, Kotlin, Swift"], ["Database", "PostgreSQL, MySQL, MongoDB, Redis"],
  ["Communication", "WebRTC, WebSockets, notification services"], ["Infrastructure", "Docker, cloud hosting, CI/CD, monitoring and backup tooling"],
  ["Healthcare exchange", "HL7, FHIR, DICOM"],
] as const;

export const privacyTopics = [
  ["Identity and permissions", "Secure authentication, least-privilege roles, session management and controlled access to sensitive information."],
  ["Data lifecycle", "Consent workflows, data minimization, appropriate encryption in transit and at rest, and explicit retention policies."],
  ["Operational assurance", "Audit logging, secure APIs, security testing and rehearsed backup and recovery procedures."],
] as const;

export const deliverySteps = [
  ["Healthcare discovery", "Observe tasks with patients, clinicians and administrative owners."],
  ["Requirements and risk assessment", "Define clinical boundaries, privacy needs, external dependencies and failure paths."],
  ["Architecture and planning", "Assign record ownership, permissions and interface contracts."],
  ["Healthcare UI/UX design", "Prototype accessible journeys and review difficult handoffs with users."],
  ["Software development", "Implement the agreed modules and approved connections."],
  ["Testing and validation", "Test software behavior and arrange any required clinical validation with qualified owners."],
  ["Deployment and training", "Prepare environments, operating guidance and role-specific training."],
  ["Maintenance and improvement", "Agree on monitoring, change control and ongoing responsibilities."],
] as const;

export const healthcareFaqs = [
  ["What healthcare software can be scoped?", "The catalog covers virtual care, hospital operations, records, diagnostics, pharmacy and healthcare administration. Choose a workflow to explore its proposed modules."],
  ["Can a telemedicine platform include separate workspaces?", "A project can combine patient booking, clinician documentation and administrative credential review. Permissions and handoffs are defined during discovery."],
  ["Can patients and doctors use separate applications?", "Yes. The applications can share a scheduling service while exposing different actions and records to each role."],
  ["Can laboratory and pharmacy systems connect to hospital software?", "Assess the available interfaces, identifiers and approval responsibilities before agreeing on the order and report flows."],
  ["Can our existing hospital software stay in place?", "Discovery identifies systems of record and supported export or API options. A pilot can validate one exchange before a broader integration."],
  ["How are privacy requirements addressed?", "Document the purpose, minimum data, authorized roles, retention and consent requirements for each workflow with the organization."],
  ["Can branches have different settings?", "Branch-specific calendars, inventories and permissions can be scoped while preserving agreed reporting definitions."],
  ["Can a payment gateway be integrated?", "Evaluate merchant eligibility, provider interfaces, refunds and reconciliation before including payment processing in a project."],
  ["What determines development cost?", "Modules, interfaces, migration quality, validation responsibilities and support arrangements determine the quotation."],
  ["How is the delivery schedule set?", "Review dependencies, stakeholder availability and pilot acceptance criteria before agreeing on a phased schedule."],
  ["Can maintenance be included?", "Support can be scoped around system ownership, maintenance windows, issue handling and recovery responsibilities."],
  ["How can we discuss our requirements?", "Start with the organization type, workflow, intended users, current systems and decision owners. Use the healthcare consultation or contact link."],
].map(([question, answer]) => ({ question, answer }));
