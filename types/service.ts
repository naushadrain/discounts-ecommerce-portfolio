import type { serviceDestinations, industries } from "@/data/navigation-destinations";
import type { NavigationIcon } from "@/types/navigation";

export type ServiceSlug = (typeof serviceDestinations)[number][0];
export const categories = ["Software Development", "Design & Innovation", "Infrastructure & Security", "Consulting & Support"] as const;
export type ServiceCategory = (typeof categories)[number];

export interface ServiceContent {
  slug: ServiceSlug;
  category: ServiceCategory;
  eyebrow: string;
  headline: string;
  overview: string;
  heroDescription: string;
  shortDescription: string;
  heroImageAlt: string;
  capabilities: readonly string[];
  features: readonly { title: string; description: string }[];
  businessChallenges: readonly string[];
  solutionTypes: readonly string[];
  benefits: readonly string[];
  technologies: readonly string[];
  industries: readonly { slug: (typeof industries)[number][0]; description: string }[];
  healthcareHeading: string;
  healthcareApplications: readonly string[];
  developmentProcess: readonly string[];
  deliverables: readonly string[];
  engagementModels: readonly string[];
  faqs: readonly { question: string; answer: string }[];
  relatedServiceSlugs: readonly ServiceSlug[];
  relatedProjectIds: readonly string[];
  isFeatured: boolean;
}

export interface ServiceProfile extends ServiceContent {
  isActive: boolean;
  id: string;
  title: string;
  shortTitle: string;
  iconKey: NavigationIcon;
  heroImage: string;
  displayOrder: number;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: readonly string[];
}
