import type { ContentEntry } from "@/types/content";
import type { NavigationIcon } from "@/types/navigation";

export type Destination = readonly [
  slug: string,
  title: string,
  description: string,
  icon: NavigationIcon,
];

export const software = [
  ["web-development","Web Development","Websites and web applications.","globe"],
  ["mobile-app-development","Mobile App Development","Applications for iOS and Android.","smartphone"],
  ["custom-software-development","Custom Software Development","Software built around your workflows.","code"],
  ["ecommerce-development","E-commerce Development","Storefronts, catalogs, and checkout.","cart"],
  ["api-development","API Development & Integration","Connect applications and data systems.","plug"],
] as const satisfies readonly Destination[];

export const innovation = [
  ["ui-ux-design","UI/UX Design","Accessible, user-centered interfaces.","design"],
  ["ai-automation","AI & Automation","AI integration and workflow automation.","sparkles"],
  ["software-testing","Software Testing & QA","Quality checks across the release cycle.","check"],
] as const satisfies readonly Destination[];

export const infrastructure = [
  ["cloud-devops","Cloud & DevOps","Cloud infrastructure and delivery pipelines.","cloud"],
  ["cybersecurity","Cybersecurity","Application and infrastructure security.","shield"],
  ["it-consulting","IT Consulting","Technical guidance for business decisions.","messages"],
  ["maintenance-support","Maintenance & Support","Support for existing software and systems.","settings"],
] as const satisfies readonly Destination[];

export const healthcare = [
  ["telemedicine","Telemedicine Platforms","Virtual consultations and remote care.","video"],
  ["hospital-management","Hospital Management System","Clinical and administrative workflows.","hospital"],
  ["electronic-medical-records","Electronic Medical Records","Digital patient records.","files"],
  ["online-pharmacy","Online Pharmacy Solutions","Pharmacy orders and operations.","pill"],
  ["laboratory-management","Laboratory Management System","Lab workflows and reporting.","flask"],
  ["healthcare-applications","Healthcare Mobile Applications","Mobile tools for patients and care teams.","smartphone"],
] as const satisfies readonly Destination[];

export const healthcareDirectory = [
  ...healthcare,
  ["doctor-appointment","Doctor Appointment System","Doctor availability, booking and reception queues.","messages"],
  ["clinic-management","Clinic Management System","Visit coordination and branch administration.","building"],
  ["healthcare-billing","Healthcare Billing & Insurance","Charges, claims and reconciliation.","briefcase"],
  ["remote-patient-monitoring","Remote Patient Monitoring","Device observations and care-team review.","heart"],
  ["healthcare-erp","Healthcare ERP","Purchasing, staffing and financial administration.","boxes"],
  ["healthcare-ai","Healthcare AI & Automation","Human-reviewed administrative assistance.","sparkles"],
] as const satisfies readonly Destination[];

// Navigation and static routes must use the same publication state.
const unpublishedHealthcareSlugs: ReadonlySet<string> = new Set();
export function isHealthcareActive(slug: string) {
  return !unpublishedHealthcareSlugs.has(slug);
}

export const business = [
  ["erp-crm","ERP & CRM Solutions","Business operations and customer records.","building"],
  ["inventory-billing","Inventory & Billing Systems","Stock, invoices, and payments.","boxes"],
  ["multi-vendor-marketplace","Multi-Vendor Marketplaces","Commerce platforms for multiple sellers.","store"],
  ["fleet-management","Fleet & Rider Management","Dispatch, fleet, and rider coordination.","truck"],
  ["saas-solutions","SaaS Solutions","Subscription-based software platforms.","cloud"],
] as const satisfies readonly Destination[];

export const industries = [
  ["healthcare","Healthcare & Medical","Software for providers and care teams.","heart"],
  ["ecommerce-retail","E-commerce & Retail","Online retail and commerce operations.","cart"],
  ["education","Education","Digital learning and administration.","school"],
  ["banking-finance","Banking & Finance","Financial operations and customer tools.","landmark"],
  ["transport-logistics","Transportation & Logistics","Transport and delivery workflows.","truck"],
  ["travel-hospitality","Travel & Hospitality","Guest and travel operations.","plane"],
  ["real-estate","Real Estate","Property and customer workflows.","building"],
  ["manufacturing","Manufacturing","Production and inventory workflows.","factory"],
  ["startups-enterprises","Startups & Enterprises","Software for growing organizations.","briefcase"],
  ["ngo-government","NGO & Government","Tools for public and nonprofit services.","handshake"],
] as const satisfies readonly Destination[];
export const serviceDestinations = [...software, ...innovation, ...infrastructure];
// Publication state is shared with client navigation without loading detail-page copy.
const unpublishedServiceSlugs: ReadonlySet<string> = new Set();
export function isServiceActive(slug: string) {
  return !unpublishedServiceSlugs.has(slug);
}

export function findDestination(destinations: readonly Destination[], slug: string): ContentEntry | undefined {
  const destination = destinations.find(([destinationSlug]) => destinationSlug === slug);
  if (!destination) return undefined;

  const [, title, description] = destination;
  return { id: slug, slug, title, description };
}
