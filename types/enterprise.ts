import type { Product, Industry } from "@/types/content";
import type { HealthcareContent, HealthcareSlug } from "@/types/healthcare";
import type { ServiceSlug } from "@/types/service";
import type { industries as industryDirectory } from "@/data/navigation-destinations";
import type { NavigationIcon } from "@/types/navigation";

export const productCategories = ["Healthcare Technology", "Enterprise Management", "Sales & Commerce", "Fleet & Logistics", "Education Technology", "Finance & Administration", "Hospitality & Real Estate", "SaaS & Business Intelligence"] as const;
export type CatalogCategory = typeof productCategories[number];
export type IndustrySlug = typeof industryDirectory[number][0];
export type BusinessSlug = "erp" | "crm" | "inventory-management" | "billing-pos" | "fleet-management" | "marketplace" | "school-management" | "learning-management" | "hr-payroll" | "accounting-management" | "hotel-management" | "logistics-management" | "real-estate-management" | "saas-platform" | "business-intelligence";
export type ProductSlug = BusinessSlug | HealthcareSlug;
type Questions = readonly { question: string; answer: string }[];

interface ProfileContent {
  headline: string;
  overview: string;
  businessChallenges: readonly string[];
  benefits: readonly string[];
  relatedProductSlugs: readonly ProductSlug[];
  relatedServiceSlugs: readonly ServiceSlug[];
  faqs: Questions;
  isActive: boolean;
}

export interface BusinessContent extends ProfileContent {
  slug: BusinessSlug;
  title: string;
  shortTitle: string;
  category: Exclude<CatalogCategory, "Healthcare Technology">;
  shortDescription: string;
  solutionStatus: HealthcareContent["solutionStatus"];
  iconKey: NavigationIcon;
  targetAudience: readonly string[];
  userRoles: readonly string[];
  modules: readonly { title: string; description: string; items: readonly string[] }[];
  workflows: readonly string[];
  integrations: readonly string[];
  technologies: readonly string[];
  deploymentOptions: readonly string[];
  customizationOptions: readonly string[];
  securityConsiderations: string;
  deliverables: readonly string[];
  gallery: readonly { src: string; alt: string }[];
  isFeatured: boolean;
}

interface DisplayFields {
  heroImage: string;
  heroImageAlt: string;
  seoTitle: string;
  seoDescription: string;
  displayOrder: number;
}

export interface BusinessSolution extends Omit<Product, "slug" | "title">, BusinessContent, DisplayFields {
  relatedIndustrySlugs: readonly IndustrySlug[];
}

export interface IndustryContent extends ProfileContent {
  slug: IndustrySlug;
  targetOrganizations: readonly string[];
  digitalSolutions: readonly string[];
  useCases: readonly string[];
  integrationRequirements: readonly string[];
  relatedIndustrySlugs: readonly IndustrySlug[];
  relatedProjectIds: readonly string[];
}

export interface IndustryProfile extends Omit<Industry,"slug">, IndustryContent, DisplayFields {
  shortTitle: string;
  shortDescription: string;
  iconKey: NavigationIcon;
  technologies: readonly string[];
}
