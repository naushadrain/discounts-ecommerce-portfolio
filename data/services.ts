import type { Service } from "@/types/content";

export const services: readonly Service[] = [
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
    id: "e-commerce",
    slug: "e-commerce",
    title: "E-commerce Platforms",
    description: "Storefronts and tools for managing catalogs, orders, and customer journeys.",
    category: "technology",
  },
  {
    id: "web-development",
    slug: "web-development",
    title: "Website and Web Application Development",
    description: "Responsive websites and web applications for business needs.",
    category: "technology",
  },
  {
    id: "mobile-development",
    slug: "mobile-development",
    title: "Android and iOS Development",
    description: "Mobile application development for Android and iOS.",
    category: "technology",
  },
  {
    id: "custom-software",
    slug: "custom-software",
    title: "Custom Software Development",
    description: "Software built around specific business workflows and requirements.",
    category: "technology",
  },
  {
    id: "erp-crm",
    slug: "erp-crm",
    title: "ERP and CRM Systems",
    description: "Systems for managing business operations and customer relationships.",
    category: "technology",
  },
  {
    id: "ui-ux-design",
    slug: "ui-ux-design",
    title: "UI/UX Design",
    description: "Interface design for clear and accessible digital experiences.",
    category: "technology",
  },
  {
    id: "cloud-devops",
    slug: "cloud-devops",
    title: "Cloud Computing and DevOps",
    description: "Cloud infrastructure and software delivery support.",
    category: "technology",
  },
  {
    id: "ai-automation",
    slug: "ai-automation",
    title: "AI Integration and Automation",
    description: "AI integration and automation for suitable business workflows.",
    category: "technology",
  },
  {
    id: "it-consulting",
    slug: "it-consulting",
    title: "IT Consulting and Technical Support",
    description: "Technical guidance and support for software and infrastructure.",
    category: "technology",
  },
];

export const healthcareServices = services.filter(({ category }) => category === "healthcare");
