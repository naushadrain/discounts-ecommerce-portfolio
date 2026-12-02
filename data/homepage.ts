import { business, healthcare, industries, isHealthcareActive, serviceDestinations } from "@/data/navigation-destinations";
import { services } from "@/data/services";
import { routes } from "@/constants";

export const homeServices = serviceDestinations.flatMap(([slug, title, , icon]) => {
  const service = services.find(entry => entry.slug === slug);
  return service ? [{ title, description: service.shortDescription, icon, href: `${routes.services}/${slug}` }] : [];
});

const healthcareFeatures = {
  telemedicine: ["Online doctor consultations", "Video visits", "Appointment booking", "Digital prescriptions", "Patient and doctor applications"],
  "hospital-management": ["Patient registration", "OPD and IPD workflows", "Billing and administration", "Hospital reporting"],
  "electronic-medical-records": ["Digital patient records", "Clinical documentation", "Medical history", "Controlled record access"],
  "online-pharmacy": ["Medicine catalog", "Prescription workflows", "Order management", "Inventory and delivery integration"],
  "laboratory-management": ["Lab test booking", "Sample tracking", "Digital reports", "Diagnostic workflows"],
  "healthcare-applications": ["Patient applications", "Doctor applications", "Health monitoring", "Appointment management"],
} satisfies Record<(typeof healthcare)[number][0], string[]>;

export const healthcareShowcase = healthcare.filter(([id]) => isHealthcareActive(id)).map(([id, title, description, icon]) => ({
  id, title, description, icon, href: `${routes.products}/${id}`, features: healthcareFeatures[id],
}));

const solutionFeatures = {
  "erp-crm": ["Business operations", "Customer relationships"],
  "inventory-billing": ["Stock management", "Invoicing and payments"],
  "multi-vendor-marketplace": ["Seller onboarding", "Catalog and order management"],
  "fleet-management": ["Dispatch workflows", "Fleet and rider tracking"],
  "saas-solutions": ["Subscription workflows", "Tenant management"],
} satisfies Record<(typeof business)[number][0], string[]>;

export const businessSolutions = [
  ...business.map(([id, title, description, icon]) => ({
    title, description, icon, href: `${routes.products}/${id}`, features: solutionFeatures[id],
  })),
  {
    title: "Business Process Automation",
    description: "Connect repetitive work across teams and applications.",
    icon: "sparkles" as const,
    href: `${routes.services}/ai-automation`,
    features: ["Workflow orchestration", "System integrations"],
  },
];

export const homeIndustries = industries.map(([slug, title, description, icon]) => ({
  title, description, icon, href: `${routes.industries}/${slug}`,
}));

export const exampleTechnologyGroups = [
  { title: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Vue.js", "Angular"] },
  { title: "Backend", items: ["Node.js", "Express.js", "Laravel", "PHP", "Python", ".NET"] },
  { title: "Mobile", items: ["Flutter", "React Native", "Kotlin", "Swift"] },
  { title: "Database", items: ["MySQL", "PostgreSQL", "MongoDB", "Redis"] },
  { title: "Cloud & DevOps", items: ["AWS", "Azure", "Google Cloud", "Docker", "Kubernetes", "GitHub Actions", "Nginx"] },
  { title: "Healthcare", items: ["HL7", "FHIR", "DICOM", "WebRTC"] },
  { title: "Design", items: ["Figma"] },
];

export const principles = [
  { title: "Business-Focused Approach", description: "Technology designed around practical business requirements.", icon: "briefcase" },
  { title: "Healthcare Technology Expertise", description: "Specialized development for healthcare and medical workflows.", icon: "heart" },
  { title: "Modern Technology Stack", description: "Maintainable software using technologies suited to the project.", icon: "code" },
  { title: "Security & Quality", description: "Security-conscious development and systematic quality assurance.", icon: "shield" },
  { title: "Transparent Collaboration", description: "Clear communication and structured project development.", icon: "messages" },
  { title: "Long-Term Support", description: "Technical support and continuous software improvements.", icon: "settings" },
] as const;

export const processSteps = [
  ["Discovery & Consultation", "Understand your business, requirements, and project goals."],
  ["Planning & Strategy", "Define the scope, technical architecture, and delivery plan."],
  ["UI/UX Design", "Create wireframes, prototypes, and user-centered interfaces."],
  ["Development", "Build frontend, backend, and mobile applications around the agreed scope."],
  ["Testing & Quality Assurance", "Validate functionality, security, usability, and performance."],
  ["Deployment & Launch", "Configure production environments and release the product."],
  ["Maintenance & Support", "Monitor, maintain, and improve the application."],
] as const;

export const engagementModels = [
  { title: "Fixed Price Project", description: "For projects with clearly defined requirements and a stable scope.", icon: "check" },
  { title: "Dedicated Development Team", description: "For businesses that need ongoing development collaboration.", icon: "briefcase" },
  { title: "Time & Material", description: "For evolving projects that need flexible development arrangements.", icon: "settings" },
] as const;
