import type { Service } from "@/types/content";

// Established healthcare and ERP pages remain accessible from existing links.
export const legacyServices: readonly Service[] = [
  {
    id: "telemedicine",
    slug: "telemedicine",
    title: "Telemedicine Platforms",
    description: "Platform development for remote consultations and virtual care.",
    category: "healthcare",
  },
  {
    id: "medical-software",
    slug: "medical-software",
    title: "Healthcare and Medical Software",
    description: "Custom applications for clinical and administrative workflows.",
    category: "healthcare",
  },
  {
    id: "hospital-management",
    slug: "hospital-management",
    title: "Hospital Management Systems",
    description: "Software for coordinating hospital operations and administrative workflows.",
    category: "healthcare",
  },
  {
    id: "online-pharmacy",
    slug: "online-pharmacy",
    title: "Online Pharmacy Solutions",
    description: "Digital platforms for pharmacy ordering and operations.",
    category: "healthcare",
  },
  {
    id: "erp-crm",
    slug: "erp-crm",
    title: "ERP and CRM Systems",
    description: "Systems for managing business operations and customer relationships.",
    category: "technology",
  },
];

export const healthcareServices = legacyServices.filter(service => service.category === "healthcare");
