import type { Technology, Faq } from "./content";
import type { ServiceSlug } from "./service";
import type { ProductSlug } from "./enterprise";

export interface StackTechnology extends Technology {
  capabilityStatus: "Verified Capability" | "Available for Project Evaluation" | "Under Evaluation";
  evidence?: string;
  officialWebsite: string;
  useCases: readonly string[];
  benefits?: readonly string[];
  relatedTechnologyIds?: readonly string[];
  relatedServiceSlugs?: readonly ServiceSlug[];
  relatedProjectSlugs?: readonly string[];
  displayOrder: number;
  isFeatured?: boolean;
  isPublished: boolean;
}
export interface TechnologyCategory {
  slug: string; title: string; headline: string; overview: string;
  architecture: readonly string[]; useCases: readonly string[]; selection: string;
  developmentApproach: readonly string[]; relatedService: ServiceSlug; relatedProduct: ProductSlug;
  faqs: readonly Pick<Faq,"question"|"answer">[]; isPublished: boolean;
}
