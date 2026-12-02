import { industries as directory } from "./navigation-destinations";
import type { IndustryContent, IndustryProfile } from "@/types/enterprise";

const content: readonly IndustryContent[] = [
  {
    slug: "healthcare",
    headline: "Digital Technology for Connected Healthcare Organizations",
    overview: "Map the handoffs between reception, clinical teams, diagnostics and finance before deciding which system should own each record.",
    targetOrganizations: ["Hospitals", "Clinics", "Doctors", "Pharmacies", "Diagnostic laboratories", "Healthcare startups", "Medical colleges"],
    businessChallenges: ["Disconnected healthcare systems", "Manual appointment workflows", "Fragmented medical records", "Administrative complexity", "Limited digital patient experiences"],
    digitalSolutions: ["Telemedicine platforms", "Hospital management systems", "Electronic medical records", "Online pharmacy", "Laboratory management", "Healthcare mobile applications", "Healthcare ERP"],
    useCases: ["Start with a referral", "Trace a laboratory order from the encounter to authorized release", "Reconcile a department charge against the visit"],
    integrationRequirements: ["Hospital encounter IDs", "Consent and record access", "Order and report interfaces"],
    benefits: ["Consistent visit references can reduce repeat entry.", "A visible release state helps staff distinguish drafts from permitted reports."],
    relatedProductSlugs: ["telemedicine", "hospital-management", "electronic-medical-records", "online-pharmacy", "laboratory-management", "healthcare-applications", "healthcare-erp"],
    relatedServiceSlugs: ["custom-software-development", "api-development"],
    relatedIndustrySlugs: ["education", "banking-finance"],
    relatedProjectIds: [],
    faqs: [
      {
        question: "Which department should lead a pilot?",
        answer: "Choose a bounded pathway with an accountable clinical and operational owner.",
      },
      {
        question: "Can our hospital keep its existing record system?",
        answer: "Identify its supported interfaces and test one exchange using synthetic records.",
      },
      {
        question: "Who should approve data sharing?",
        answer: "The organization must agree on the purpose, recipient, fields and consent requirements before implementation.",
      },
      {
        question: "How do laboratory results reach a portal?",
        answer: "Separate reviewer authorization from delivery and link each released version to its encounter.",
      },
      {
        question: "Where can we explore clinical modules?",
        answer: "The healthcare catalog describes proposed workspaces for patients, clinicians and administrators.",
      },
    ],
    isActive: true,
  },
  {
    slug: "ecommerce-retail",
    headline: "Connecting Digital Commerce With Modern Retail Operations",
    overview: "Connect stock reservations, order events and payments so a shopper sees availability the fulfillment team can honor.",
    targetOrganizations: ["Retail stores", "Online retailers", "Wholesale businesses", "Distributors", "Supermarkets", "Multi-vendor marketplaces"],
    businessChallenges: ["Manual inventory management", "Disconnected sales channels", "Complex order processing", "Limited customer visibility", "Payment and delivery integration"],
    digitalSolutions: ["E-commerce websites", "Mobile shopping applications", "Multi-vendor marketplaces", "Inventory management", "Billing and POS systems", "CRM", "Logistics management"],
    useCases: ["Reserve stock for an online purchase", "Route a pickup order to the correct branch", "Reconcile a returned item and refund"],
    integrationRequirements: ["SKU mapping", "Payment status events", "Fulfillment and delivery APIs"],
    benefits: ["Stock reservations can make channel availability easier to reconcile.", "Shared order states give support staff a clearer view of exceptions."],
    relatedProductSlugs: ["marketplace", "inventory-management", "billing-pos", "crm", "logistics-management"],
    relatedServiceSlugs: ["ecommerce-development", "mobile-app-development", "api-development"],
    relatedIndustrySlugs: ["transport-logistics", "manufacturing"],
    relatedProjectIds: [],
    faqs: [
      {
        question: "Can a store support pickup and delivery?",
        answer: "Give each channel rules for reservation, fulfillment location and cancellation.",
      },
      {
        question: "How should returns affect inventory?",
        answer: "Agree on inspection, restocking and refund states before releasing stock for resale.",
      },
      {
        question: "Can an existing POS feed the storefront?",
        answer: "Inspect SKU identifiers, latency and stock ownership before selecting a synchronization method.",
      },
      {
        question: "How are marketplace sellers paid?",
        answer: "Scope commissions, deductions and settlement statements by seller agreement.",
      },
      {
        question: "Which retail flow should be tested first?",
        answer: "Follow one order through payment, reservation, handoff and a return.",
      },
    ],
    isActive: true,
  },
  {
    slug: "education",
    headline: "Building Connected Digital Learning Environments",
    overview: "Follow a learner from admission to assessment. Academic staff, guardians and accounts teams need different views of the same school year.",
    targetOrganizations: ["Schools", "Colleges", "Universities", "Training institutes", "Online learning platforms", "Education startups"],
    businessChallenges: ["Manual student administration", "Disconnected academic records", "Complex fee collection", "Limited parent communication", "Digital learning accessibility"],
    digitalSolutions: ["School management systems", "Learning management systems", "Student information systems", "Online examination platforms", "Attendance management", "Fee management", "Parent and teacher applications", "Educational websites"],
    useCases: ["Assign an admitted learner to a section", "Publish assignments to the enrolled class", "Release approved results to permitted guardians"],
    integrationRequirements: ["Student identifiers", "Academic calendar", "Fee ledger and guardian portal"],
    benefits: ["Linked rosters reduce repeated class setup.", "Clear release permissions help staff share progress with the right household."],
    relatedProductSlugs: ["school-management", "learning-management", "hr-payroll"],
    relatedServiceSlugs: ["web-development", "mobile-app-development", "ui-ux-design"],
    relatedIndustrySlugs: ["healthcare", "ngo-government"],
    relatedProjectIds: [],
    faqs: [
      {
        question: "Can guardian access follow household relationships?",
        answer: "Model verified guardian links and permitted records separately for each learner.",
      },
      {
        question: "How can a college organize semesters?",
        answer: "Define terms, courses and enrolment rules before adapting the academic calendar.",
      },
      {
        question: "Can teachers publish assignments from a phone?",
        answer: "Prototype the assignment and submission journey against supported devices and connectivity.",
      },
      {
        question: "Can historic marks be imported?",
        answer: "Map grades and academic years, then reconcile sample records with academic staff.",
      },
      {
        question: "How is children’s information protected?",
        answer: "Review age-appropriate permissions, consent, retention and staff access during planning.",
      },
    ],
    isActive: true,
  },
  {
    slug: "banking-finance",
    headline: "Technology for Connected Financial Operations",
    overview: "Trace financial documents through preparation, review and posting. Each decision needs an owner, supporting evidence and a controlled correction path.",
    targetOrganizations: ["Financial institutions", "Fintech startups", "Cooperatives", "Accounting organizations", "Financial service businesses"],
    businessChallenges: ["Approval records are difficult to trace", "Sensitive exports cross role boundaries"],
    digitalSolutions: ["Financial administration platforms", "Accounting management", "Customer relationship management", "Document management", "Financial reporting", "Payment integrations", "Customer portals", "Workflow automation"],
    useCases: ["Route an expense for independent approval", "Reconcile a statement against ledger entries", "Publish an authorized period report"],
    integrationRequirements: ["Ledger references", "Provider payment events", "Access review and audit records"],
    benefits: ["Staff can trace a balance to its source documents.", "Approval history can clarify who authorized a change."],
    relatedProductSlugs: ["accounting-management", "crm", "business-intelligence"],
    relatedServiceSlugs: ["custom-software-development", "cybersecurity", "api-development"],
    relatedIndustrySlugs: ["ecommerce-retail", "startups-enterprises"],
    relatedProjectIds: [],
    faqs: [
      {
        question: "Can approval limits vary by team?",
        answer: "Model authority by role and amount and define what happens when a limit is exceeded.",
      },
      {
        question: "How should a posted error be corrected?",
        answer: "Finance owners define reversal and adjustment rules that retain the original entry.",
      },
      {
        question: "Can statements be imported?",
        answer: "Validate the format and match references in a controlled reconciliation process.",
      },
      {
        question: "Who sees financial reports?",
        answer: "Scope access by company, account and responsibility and audit sensitive exports.",
      },
      {
        question: "Can you scope a customer portal?",
        answer: "Review identity, document access and permitted transactions with the institution before design.",
      },
    ],
    isActive: true,
  },
  {
    slug: "transport-logistics",
    headline: "Connected Technology for Smarter Transportation Operations",
    overview: "Connect dispatch decisions to the people, vehicles and settlements behind them. Dispatchers need a current assignment while accountants need a traceable closeout.",
    targetOrganizations: ["Ride-hailing fleet partners", "Rider and driver management companies", "Transportation businesses", "Logistics providers", "Delivery companies", "Vehicle rental businesses", "Distribution organizations"],
    businessChallenges: ["Vehicle changes break assignment history", "Cash collections do not match deposits"],
    digitalSolutions: ["Fleet management systems", "Rider and driver management", "Vehicle management", "Daily earnings management", "Dispatch management", "Delivery tracking", "Route planning", "Expense management", "Settlement management", "Fleet analytics"],
    useCases: ["Assign a vehicle and driver to a route", "Record a failed delivery and next action", "Reconcile cash deposits to a settlement"],
    integrationRequirements: ["Dispatch references", "Optional location feeds", "Fleet expenses and settlement ledger"],
    benefits: ["A shared assignment history supports dispatch handovers.", "Reconciliation can expose missing deposits before closeout."],
    relatedProductSlugs: ["fleet-management", "logistics-management", "accounting-management"],
    relatedServiceSlugs: ["mobile-app-development", "api-development", "custom-software-development"],
    relatedIndustrySlugs: ["ecommerce-retail", "travel-hospitality"],
    relatedProjectIds: [],
    faqs: [
      {
        question: "Can a vehicle move between drivers?",
        answer: "Use dated assignments so each trip and expense stays with the right operating period.",
      },
      {
        question: "Can delivery events arrive offline?",
        answer: "Plan local queues, timestamps and a reconciliation rule for duplicated events.",
      },
      {
        question: "Can company deductions vary?",
        answer: "Record configurable compensation terms with effective dates and approval history.",
      },
      {
        question: "How are location feeds scoped?",
        answer: "Agree on permission, collection windows and retention before connecting devices.",
      },
      {
        question: "Can we import daily earnings?",
        answer: "Evaluate authorized source files and reconcile totals before automating imports.",
      },
    ],
    isActive: true,
  },
  {
    slug: "travel-hospitality",
    headline: "Digital Experiences for Modern Travel and Hospitality",
    overview: "A reservation crosses sales, front desk, housekeeping and accounts. Keep room inventory, guest requests and final folios tied to the same stay.",
    targetOrganizations: ["Hotels", "Resorts", "Travel agencies", "Tour operators", "Guest houses", "Hospitality businesses"],
    businessChallenges: ["Room inventory changes across sales channels", "Folio items arrive after checkout"],
    digitalSolutions: ["Hotel management systems", "Online reservation platforms", "Room inventory management", "Travel booking websites", "Tour package management", "Customer portals", "Billing and payment integration", "CRM", "Mobile applications"],
    useCases: ["Hold a room during booking", "Route a room-turnover task to housekeeping", "Reconcile a guest folio at checkout"],
    integrationRequirements: ["Reservation channel identifiers", "Room inventory", "Payment and folio references"],
    benefits: ["Shared stay states make room handovers clearer.", "A linked folio helps explain charges at checkout."],
    relatedProductSlugs: ["hotel-management", "crm", "accounting-management"],
    relatedServiceSlugs: ["web-development", "api-development", "mobile-app-development"],
    relatedIndustrySlugs: ["transport-logistics", "real-estate"],
    relatedProjectIds: [],
    faqs: [
      {
        question: "How can booking channels share availability?",
        answer: "Assess channel interfaces and choose one authority for room inventory.",
      },
      {
        question: "Can a property hold rooms temporarily?",
        answer: "Define hold duration, expiry and cancellation behavior with reception.",
      },
      {
        question: "Can housekeeping use a separate view?",
        answer: "Limit its queue to room status, service requests and assigned tasks.",
      },
      {
        question: "Can tour enquiries enter a CRM?",
        answer: "Map source, travel preferences and follow-up owner when capturing the enquiry.",
      },
      {
        question: "What is required for multi-property reporting?",
        answer: "Agree on comparable room types, revenue categories and period boundaries.",
      },
    ],
    isActive: true,
  },
  {
    slug: "real-estate",
    headline: "Connecting Properties, Projects and Business Operations",
    overview: "Property records connect enquiries, visits, contracts and maintenance. Model the unit, the customer relationship and the document history separately.",
    targetOrganizations: ["Real estate agencies", "Property developers", "Construction companies", "Property management businesses"],
    businessChallenges: ["Listing availability goes stale", "Contracts and amendments lose version history"],
    digitalSolutions: ["Property listing platforms", "Real estate marketplaces", "Lead management", "Property CRM", "Construction project management", "Rental management", "Document management", "Payment tracking", "Property administration dashboards"],
    useCases: ["Route an enquiry to a responsible agent", "Reserve a viewing without marking a unit sold", "Attach a maintenance request to a lease"],
    integrationRequirements: ["Unit and project IDs", "CRM enquiries", "Lease documents and payment ledger"],
    benefits: ["Consistent property references support agent handovers.", "Document versioning makes lease changes easier to trace."],
    relatedProductSlugs: ["real-estate-management", "crm", "accounting-management"],
    relatedServiceSlugs: ["web-development", "custom-software-development"],
    relatedIndustrySlugs: ["travel-hospitality", "startups-enterprises"],
    relatedProjectIds: [],
    faqs: [
      {
        question: "Can the public catalog exclude internal documents?",
        answer: "Define a separate publication view with approved listing fields and media.",
      },
      {
        question: "How do agents share enquiries?",
        answer: "Use assignment and consent rules with a visible transfer history.",
      },
      {
        question: "Can lease amendments be recorded?",
        answer: "Link each amendment to the original lease and its effective dates.",
      },
      {
        question: "What can a construction project view include?",
        answer: "Scope milestones, document approvals and cost references with project owners.",
      },
      {
        question: "Can tenants submit maintenance requests?",
        answer: "A portal can route requests to an authorized manager and track completion.",
      },
    ],
    isActive: true,
  },
  {
    slug: "manufacturing",
    headline: "Digital Solutions for Connected Manufacturing Operations",
    overview: "Connect planning and purchasing to actual warehouse movements. Administrative software can track the work order, materials and exceptions around production.",
    targetOrganizations: ["Manufacturing companies", "Factories", "Production businesses", "Industrial suppliers", "Distribution organizations"],
    businessChallenges: ["Work orders compete for materials", "Quality holds are missed in available stock"],
    digitalSolutions: ["Enterprise ERP", "Production planning", "Inventory management", "Procurement management", "Supplier management", "Warehouse management", "Quality control workflows", "Asset management", "Business intelligence"],
    useCases: ["Reserve material against a work order", "Receive a supplier shipment into quarantine", "Reconcile finished goods with stock and cost records"],
    integrationRequirements: ["Bill of materials", "Warehouse movement references", "Supplier and finance ledgers"],
    benefits: ["Material history helps planners investigate shortages.", "Linked receipts and invoices support purchasing decisions."],
    relatedProductSlugs: ["erp", "inventory-management", "business-intelligence"],
    relatedServiceSlugs: ["custom-software-development", "api-development", "it-consulting"],
    relatedIndustrySlugs: ["transport-logistics", "ecommerce-retail"],
    relatedProjectIds: [],
    faqs: [
      {
        question: "Can a work order reserve components?",
        answer: "Define reservation and substitution rules with planning and store teams.",
      },
      {
        question: "How are quality exceptions recorded?",
        answer: "Assign a hold status, reviewer and disposition to the affected batch.",
      },
      {
        question: "Can purchasing and accounts share records?",
        answer: "Use purchase order, receipt and invoice references for matching.",
      },
      {
        question: "Does the scope include machine control?",
        answer: "The concepts cover planning and reporting. Equipment control requires a separately qualified assessment.",
      },
      {
        question: "How should a warehouse pilot start?",
        answer: "Choose a bounded product family and reconcile opening quantities before go-live.",
      },
    ],
    isActive: true,
  },
  {
    slug: "startups-enterprises",
    headline: "Technology That Supports Every Stage of Business Growth",
    overview: "Choose the smallest release that tests a real workflow. For established teams, identify which existing systems should stay authoritative during migration.",
    targetOrganizations: ["Early-stage startups", "Small businesses", "Growing companies", "Established enterprises", "SaaS businesses"],
    businessChallenges: ["Pilot scope keeps expanding", "Existing tools disagree on record ownership"],
    digitalSolutions: ["MVP development", "Custom software", "SaaS platforms", "Enterprise ERP", "CRM", "Web applications", "Mobile applications", "Business automation", "Cloud infrastructure", "AI integration"],
    useCases: ["Pilot one customer journey", "Onboard a tenant with scoped permissions", "Expand a proven workflow to a second business unit"],
    integrationRequirements: ["Identity provider", "Billing and entitlement events", "Existing enterprise APIs"],
    benefits: ["Smaller releases can surface integration risks earlier.", "Clear ownership makes later expansion easier to plan."],
    relatedProductSlugs: ["saas-platform", "erp", "crm", "business-intelligence"],
    relatedServiceSlugs: ["custom-software-development", "cloud-devops", "ai-automation"],
    relatedIndustrySlugs: ["banking-finance", "manufacturing"],
    relatedProjectIds: [],
    faqs: [
      {
        question: "How is an MVP scope selected?",
        answer: "Prioritize one user group, decision and measurable acceptance condition.",
      },
      {
        question: "Can a pilot evolve into SaaS?",
        answer: "Evaluate tenant identity, data boundaries and support ownership before broadening access.",
      },
      {
        question: "Can enterprise systems be replaced gradually?",
        answer: "Choose migration boundaries and reconcile data at each cutover.",
      },
      {
        question: "Can usage-based plans be explored?",
        answer: "Define metering, dispute handling and entitlement rules before billing design.",
      },
      {
        question: "What changes when a team scales?",
        answer: "Review permissions, release controls, auditability and operational responsibilities.",
      },
    ],
    isActive: true,
  },
  {
    slug: "ngo-government",
    headline: "Digital Solutions for Organizations Serving Communities",
    overview: "Plan public information and internal program records around different audiences. Build accessible publication flows and limit access to personal case information.",
    targetOrganizations: ["NGOs", "INGOs", "Public institutions", "Community organizations", "Government departments", "Development organizations"],
    businessChallenges: ["Field data is duplicated", "Public reports may expose private case details"],
    digitalSolutions: ["Beneficiary management", "Project management", "Program monitoring", "Grant administration", "Document management", "Public information portals", "Data collection applications", "Reporting and analytics", "Role-based administration"],
    useCases: ["Register a program activity with minimum data", "Review a grant milestone and evidence", "Publish an approved aggregate report"],
    integrationRequirements: ["Program identifiers", "Field collection tools", "Document retention and reporting"],
    benefits: ["Controlled publication supports transparency.", "Assigned review stages make missing evidence easier to identify."],
    relatedProductSlugs: ["business-intelligence", "accounting-management", "hr-payroll"],
    relatedServiceSlugs: ["web-development", "ui-ux-design", "cybersecurity"],
    relatedIndustrySlugs: ["education", "healthcare"],
    relatedProjectIds: [],
    faqs: [
      {
        question: "Can public reports exclude personal information?",
        answer: "Define aggregate outputs and review disclosure risks before publishing.",
      },
      {
        question: "Can field staff collect information offline?",
        answer: "Agree on device protection, synchronization and deletion before enabling local storage.",
      },
      {
        question: "How are grant documents reviewed?",
        answer: "Use versioned submissions with named reviewers and a decision history.",
      },
      {
        question: "Can community portals support accessible access?",
        answer: "Test keyboard journeys, language needs and low-bandwidth pages with representative users.",
      },
      {
        question: "Who can change a program indicator?",
        answer: "Assign a reporting owner and keep definitions and effective dates with each revision.",
      },
    ],
    isActive: true,
  },
];

export const industries: readonly IndustryProfile[] = content.flatMap((entry, index) => {
  if (!entry.isActive) return [];
  const destination = directory.find(([slug]) => slug === entry.slug);
  if (!destination) throw new Error("Missing industry destination: " + entry.slug);
  const [, title, description, iconKey] = destination;
  return [{
    ...entry, id: entry.slug, title, shortTitle: title, description, shortDescription: description, iconKey,
    heroImage: "/images/industries/" + entry.slug + ".svg", heroImageAlt: title + " workflow showing " + entry.useCases[0].toLowerCase(),
    displayOrder: index + 1, serviceSlugs: entry.relatedServiceSlugs,
    technologies: ["Responsive portals", "Relational data storage", "Permission-scoped APIs"],
    seoTitle: title + " Software Solutions", seoDescription: entry.overview,
  }];
});
