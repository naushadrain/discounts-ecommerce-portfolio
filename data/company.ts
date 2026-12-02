import { site } from "@/config/site";
import type { PublicationImage } from "@/types/content";
import type { serviceDestinations } from "@/data/navigation-destinations";

interface CompanyPublication {
  establishedDate?: string;
  registrationNumber?: string;
  taxNumber?: string;
  registeredOffice?: string;
  phones?: readonly string[];
  emails?: readonly string[];
  document?: {
    title: string;
    /** Public asset relative to public/documents/. */
    filename: string;
    cover?: PublicationImage;
    updatedOn?: string;
  };
}

// Add only information approved for public distribution.
export const publication: CompanyPublication = {};

export const company = {
  name: site.name,
  tagline: site.tagline,
  website: site.url?.href,
  socialLinks: site.socialLinks,
  contact: site.contact,
  introduction: `${site.name} is a technology solutions company focused on healthcare innovation, software development, e-commerce and digital transformation.`,
  description: "We help organizations turn business challenges into practical digital solutions through thoughtful design, modern software architecture and end-to-end development.",
  purpose: [
    ["Our Mission", "To deliver innovative, secure and scalable technology solutions that simplify business operations, improve healthcare accessibility and create meaningful digital experiences."],
    ["Our Vision", "To become a trusted technology partner recognized for innovation, healthcare technology expertise and sustainable digital transformation."],
    ["Our Commitment", "To approach every project with professionalism, thoughtful development, transparent collaboration and a commitment to continuous improvement."],
  ],
  values: [
    ["Innovation", "We embrace new ideas and suitable modern technologies to solve real-world challenges."],
    ["Integrity", "We value honesty, responsible practices and transparent communication."],
    ["Quality", "We prioritize thoughtful design, maintainable code and systematic quality assurance."],
    ["Customer Focus", "We place business requirements and user experiences at the center of our development approach."],
    ["Collaboration", "We believe meaningful technology solutions are built through teamwork and shared understanding."],
    ["Continuous Improvement", "We learn, adapt and improve our processes as technology and business requirements evolve."],
  ],
} as const;

export const expertise = [
  { title: "Healthcare Technology", focus: "Connect care teams", items: ["Telemedicine", "Hospital management", "Medical software", "Healthcare applications"], service: null },
  { title: "Software Engineering", focus: "Build business systems", items: ["Web applications", "Mobile applications", "Custom software", "Enterprise systems"], service: "custom-software-development" },
  { title: "Digital Commerce", focus: "Connect storefronts to operations", items: ["E-commerce platforms", "Multi-vendor marketplaces", "Payment integrations", "Inventory and order management"], service: "ecommerce-development" },
  { title: "Technology Innovation", focus: "Integrate and automate", items: ["Cloud infrastructure", "DevOps", "AI integration", "Business automation", "API integration"], service: "ai-automation" },
] as const satisfies readonly { title: string; focus: string; items: readonly string[]; service: (typeof serviceDestinations)[number][0] | null }[];
