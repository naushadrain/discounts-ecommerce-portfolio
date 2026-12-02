import type { healthcareDirectory } from "@/data/navigation-destinations";
import type { Product } from "@/types/content";
import type { NavigationIcon } from "@/types/navigation";
import type { ServiceSlug } from "@/types/service";

export type HealthcareSlug = (typeof healthcareDirectory)[number][0];
export const healthcareCategories = ["Virtual Care", "Hospital & Clinic Management", "Clinical Information Systems", "Pharmacy & Diagnostics", "Healthcare Business Operations", "Healthcare Innovation"] as const;
export interface HealthcareContent {
  slug: HealthcareSlug;
  shortTitle: string;
  category: (typeof healthcareCategories)[number];
  solutionStatus: "Custom Development" | "Solution Concept" | "In Development" | "Available Product";
  headline: string;
  heroDescription: string;
  heroImageAlt: string;
  overview: string;
  targetAudience: readonly string[];
  businessChallenges: readonly string[];
  features: readonly string[];
  modules: readonly { title: string; items: readonly string[] }[];
  userRoles: readonly string[];
  workflows: readonly string[];
  interfaces: readonly string[];
  integrations: readonly string[];
  technologies: readonly string[];
  benefits: readonly string[];
  securityConsiderations: string;
  developmentProcess: readonly string[];
  deliverables: readonly string[];
  faqs: readonly { question: string; answer: string }[];
  relatedSolutionSlugs: readonly HealthcareSlug[];
  relatedServiceSlugs: readonly ServiceSlug[];
  relatedProjectIds: readonly string[];
  isFeatured: boolean;
}

export interface HealthcareSolution extends HealthcareContent, Omit<Product, "slug" | "features"> {
  isActive: boolean;
  iconKey: NavigationIcon;
  heroImage: string;
  shortDescription: string;
  seoTitle: string;
  seoDescription: string;
  displayOrder: number;
}
