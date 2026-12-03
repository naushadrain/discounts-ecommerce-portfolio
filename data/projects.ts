import type { Project } from "@/types/content";
import type { Category, Preview, ProjectProfile } from "@/types/project";
import type { IndustrySlug, ProductSlug } from "@/types/enterprise";
import { products } from "./products";
import { industries } from "./industries";

interface ConceptBrief {
  slug: string; title: string; shortTitle: string; category: Category; additionalCategories: Category[];
  product: ProductSlug | null; industry: IndustrySlug; desktop: string; mobile: string;
  shortDescription: string; overview: string; technologies: string[]; architecture: string[];
  relatedProjectSlugs: string[]; isFeatured: boolean;
}

const briefs: ConceptBrief[] = [
  {
    slug: "telemedicine-platform",
    title: "Connected Telemedicine Platform",
    shortTitle: "Virtual care",
    category: "Healthcare Technology",
    additionalCategories: ["Mobile Applications"],
    product: "telemedicine",
    industry: "healthcare",
    desktop: "Consultation room",
    mobile: "Visit itinerary",
    shortDescription: "Design the handoff from a scheduled appointment to a private consultation and an authorized visit summary.",
    overview: "A patient may book on a phone while the clinician prepares in a separate workspace. The design question is how both can identify the same visit and see only the information appropriate to their role.",
    technologies: ["Next.js","Flutter","WebRTC"],
    architecture: ["Appointment service","Visit-scoped authorization","Consultation session","Authorized visit history"],
    relatedProjectSlugs: ["hospital-management-system","healthcare-mobile-app"],
    isFeatured: true,
  },
  {
    slug: "hospital-management-system",
    title: "Connected Hospital Management System",
    shortTitle: "Hospital operations",
    category: "Healthcare Technology",
    additionalCategories: [],
    product: "hospital-management",
    industry: "healthcare",
    desktop: "Department handoffs",
    mobile: "Ward task list",
    shortDescription: "Follow one encounter as reception, wards, diagnostics and billing exchange responsibility.",
    overview: "Each department needs a different view of the encounter. A shared reference and an explicit release state would let a ward distinguish an outstanding request from a reviewed report.",
    technologies: ["React","PostgreSQL"],
    architecture: ["Department workspaces","Role-based order access","Encounter ledger","Department queues"],
    relatedProjectSlugs: ["telemedicine-platform","online-pharmacy-platform"],
    isFeatured: false,
  },
  {
    slug: "online-pharmacy-platform",
    title: "Digital Pharmacy and Medicine Management Platform",
    shortTitle: "Pharmacy operations",
    category: "Healthcare Technology",
    additionalCategories: ["E-commerce"],
    product: "online-pharmacy",
    industry: "healthcare",
    desktop: "Dispensing queue",
    mobile: "Order progress",
    shortDescription: "Connect prescription review, batch availability and order fulfillment in one proposed workflow.",
    overview: "An item can be in stock while its order is still awaiting authorization. The interface would keep those states separate and reserve release decisions for an authorized reviewer. Prescription and licensing requirements would be assessed before implementation.",
    technologies: ["React","Laravel"],
    architecture: ["Customer order form","Restricted review queue","Batch inventory","Fulfillment events"],
    relatedProjectSlugs: ["hospital-management-system","inventory-management-system"],
    isFeatured: false,
  },
  {
    slug: "ecommerce-marketplace",
    title: "Connected Multi-vendor E-commerce Platform",
    shortTitle: "Vendor marketplace",
    category: "E-commerce",
    additionalCategories: ["Mobile Applications"],
    product: "marketplace",
    industry: "ecommerce-retail",
    desktop: "Vendor order desk",
    mobile: "Shopping basket",
    shortDescription: "Trace a shopping basket across vendors, order lines and fulfillment decisions.",
    overview: "A single checkout can contain items from different sellers. The proposal would keep the customer order together while assigning fulfillment, returns and settlement to the responsible vendor.",
    technologies: ["Next.js","Laravel"],
    architecture: ["Storefront and vendor desk","Checkout API","Vendor order allocation","Settlement ledger"],
    relatedProjectSlugs: ["inventory-management-system","enterprise-erp"],
    isFeatured: false,
  },
  {
    slug: "fleet-management-erp",
    title: "Multi-company Fleet and Rider Management ERP",
    shortTitle: "Fleet & rider ERP",
    category: "Fleet & Logistics",
    additionalCategories: ["Enterprise Software","SaaS Platforms"],
    product: "fleet-management",
    industry: "transport-logistics",
    desktop: "Settlement workspace",
    mobile: "Rider daily log",
    shortDescription: "Trace a rider’s working day from vehicle assignment through earnings, deductions and settlement.",
    overview: "A fleet operator needs to distinguish collected cash, digital earnings, deposits and amounts still due. The concept links each entry to a rider, branch and configurable compensation rule before proposing a settlement.",
    technologies: ["React","Laravel","MySQL"],
    architecture: ["Platform administration","Tenant and branch authorization","Earnings and deductions ledger","Settlement reporting"],
    relatedProjectSlugs: ["enterprise-erp","inventory-management-system"],
    isFeatured: true,
  },
  {
    slug: "school-management-saas",
    title: "Multi-school Management and Education SaaS Platform",
    shortTitle: "School administration",
    category: "Education Technology",
    additionalCategories: ["SaaS Platforms"],
    product: "school-management",
    industry: "education",
    desktop: "Academic planning",
    mobile: "Guardian timetable",
    shortDescription: "Explore a school-scoped workspace for class administration, teaching, fees and guardian access.",
    overview: "A teacher may update one class while a guardian should see only the records released for their child. The proposed design separates school administration, class permissions and family access at every handoff.",
    technologies: ["React","Laravel","PostgreSQL"],
    architecture: ["Platform administration","School tenant boundary","Teacher and guardian permissions","School-scoped records"],
    relatedProjectSlugs: ["enterprise-erp","healthcare-mobile-app"],
    isFeatured: true,
  },
  {
    slug: "enterprise-erp",
    title: "Connected Enterprise Resource Planning Platform",
    shortTitle: "Enterprise ERP",
    category: "Enterprise Software",
    additionalCategories: [],
    product: "erp",
    industry: "manufacturing",
    desktop: "Procurement register",
    mobile: "Approval inbox",
    shortDescription: "Connect procurement approvals, received stock and finance through shared document references.",
    overview: "A partial delivery can make a purchase order appear complete to finance before the warehouse receives the balance. The proposal makes quantity, receipt and approval distinct events that can be reconciled.",
    technologies: ["React","TypeScript","PostgreSQL"],
    architecture: ["Branch workspace","Approval service","Inventory movements","Financial reporting"],
    relatedProjectSlugs: ["inventory-management-system","fleet-management-erp"],
    isFeatured: false,
  },
  {
    slug: "corporate-website",
    title: "Premium Corporate Technology Website",
    shortTitle: "Corporate website",
    category: "Web Development",
    additionalCategories: ["UI/UX Design"],
    product: null,
    industry: "startups-enterprises",
    desktop: "Service directory",
    mobile: "Mobile navigation",
    shortDescription: "Explore how a technology company could organize its capabilities and guide a visitor from discovery to a project brief.",
    overview: "A prospective buyer may arrive through an industry page and use different terminology from the service catalog. This editorial concept connects both paths through a common navigation and content model.",
    technologies: ["Next.js","TypeScript","Tailwind CSS"],
    architecture: ["Editorial content model","Static page generation","Public website","Contextual inquiry"],
    relatedProjectSlugs: ["ecommerce-marketplace","enterprise-erp"],
    isFeatured: false,
  },
  {
    slug: "inventory-management-system",
    title: "Connected Inventory and Stock Management Platform",
    shortTitle: "Warehouse inventory",
    category: "Enterprise Software",
    additionalCategories: [],
    product: "inventory-management",
    industry: "manufacturing",
    desktop: "Warehouse movements",
    mobile: "Receiving checklist",
    shortDescription: "Track stock from purchase receipt through batch allocation, transfer and sale.",
    overview: "A branch needs to tell stock in transit from stock available to sell. Separate dispatch and receipt records would make the receiving team’s responsibility visible for each transfer.",
    technologies: ["React","PostgreSQL"],
    architecture: ["Warehouse interface","Movement validation","Batch ledger","Availability projection"],
    relatedProjectSlugs: ["enterprise-erp","ecommerce-marketplace"],
    isFeatured: false,
  },
  {
    slug: "healthcare-mobile-app",
    title: "Connected Patient and Healthcare Mobile Experience",
    shortTitle: "Patient mobile experience",
    category: "Mobile Applications",
    additionalCategories: ["Healthcare Technology"],
    product: "healthcare-applications",
    industry: "healthcare",
    desktop: "Patient access desk",
    mobile: "Patient home",
    shortDescription: "Design a patient journey from clinician discovery to appointments and authorized report access.",
    overview: "Mobile screens need to separate routine reminders from private clinical information. The concept uses discreet notifications and an authenticated workspace for released documents.",
    technologies: ["Flutter","TypeScript"],
    architecture: ["Patient mobile interface","Authenticated API","Appointment records","Released document access"],
    relatedProjectSlugs: ["telemedicine-platform","online-pharmacy-platform"],
    isFeatured: false,
  },
];

function preview(slug: string, device: "Desktop" | "Mobile", caption: string): Preview {
  const mobile = device === "Mobile";
  return { src: `/images/projects/${slug}/${device.toLowerCase()}.svg`, alt: caption + " illustrative interface", caption, device,
    width: mobile ? 268 : 720, height: 420 };
}

function makeConcept(b: ConceptBrief, index: number): ProjectProfile {
  const p = products.find(item => item.slug === b.product);
  const desktop = preview(b.slug, "Desktop", b.desktop);
  const mobile = preview(b.slug, "Mobile", b.mobile);
  const workflows = p?.workflows ?? ["Discover a service", "Explore an industry", "Review capabilities", "Prepare a project brief"];
  const modules = p?.modules ?? [
    {title: "Service discovery", description: "Find a capability by industry or service.", items: ["Service directory", "Industry navigation", "Related solutions"]},
    {title: "Editorial publishing", description: "Prepare a page for public discovery.", items: ["Content review", "Metadata", "Static export"]},
  ];
  return {
    id: b.slug, slug: b.slug, title: b.title, shortTitle: b.shortTitle, category: b.category,
    additionalCategories: b.additionalCategories, projectType: "Solution Concept", publicationStatus: "Published", isPublished: true,
    isFeatured: b.isFeatured, displayOrder: index + 1, overview: b.overview, shortDescription: b.shortDescription,
    industry: industries.find(i => i.slug === b.industry)?.title, projectObjectives: [b.shortDescription],
    businessChallenges: p?.businessChallenges ?? ["Multiple navigation paths to the same offering", "Keeping company information consistent across pages"],
    proposedSolution: p?.overview ?? "Use a shared page model for service and industry content. Connect the two directories with descriptive links and carry the visitor’s selection into a project inquiry.",
    modules, features: p?.features ?? ["Responsive layouts", "Service discovery", "Theme selection"],
    userRoles: p?.userRoles ?? ["Visitor", "Content editor"], workflows,
    technologies: b.technologies, integrations: p?.integrations, architecture: b.architecture,
    developmentProcess: ["Map the handoff from " + workflows[0].toLowerCase() + " with the people responsible for it.",
      "Prototype the " + b.desktop.toLowerCase() + " and " + b.mobile.toLowerCase() + " using sample records.",
      "Review permissions and exceptions before testing the complete workflow."],
    deliverables: p?.deliverables ?? ["Navigation map", "Responsive component library", "Publication checklist"],
    intendedBenefits: p?.benefits ?? ["Help visitors find a relevant service.", "Give editors a consistent publication workflow."],
    sharingImage: {src: "/images/projects/" + b.slug + "/sharing.png", alt: b.desktop + " and " + b.mobile, width:1200, height:630},
    coverImage: desktop, heroImage: desktop, desktopScreenshots: [desktop], mobileScreenshots: [mobile],
    relatedProductSlugs: b.product ? [b.product] : [], relatedIndustrySlugs: [b.industry],
    relatedServiceSlugs: p?.relatedServiceSlugs ?? ["web-development"], relatedProjectSlugs: b.relatedProjectSlugs,
    seoTitle: b.shortTitle + " | Technical Walkthrough", seoDescription: b.shortDescription,
  };
}

const records: readonly ProjectProfile[] = briefs.map(makeConcept);

// Public routes and client props must start from this publication boundary.
export const publishedProjects = records.filter(p => p.isPublished && p.publicationStatus === "Published")
  .sort((a, b) => a.displayOrder - b.displayOrder);

// Existing site sections feature only verified work.
export const projects: readonly Project[] = publishedProjects.filter(p => p.projectType === "Completed Client Project")
  .map(p => ({ id: p.id, slug: p.slug, title: p.title, description: p.shortDescription, image: p.coverImage,
    industry: p.industry, category: p.category === "Healthcare Technology" ? "Healthcare" : undefined, technologySlugs: [] }));
