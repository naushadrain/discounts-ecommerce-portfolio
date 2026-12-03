import type { PublicationImage } from "@/types/content";

export const projectCategories = [
  "Healthcare", "Web Applications", "Mobile Applications", "E-commerce", "Enterprise Software",
] as const;

export type ProjectCategory = (typeof projectCategories)[number];

type MetricLabel = "Completed Projects" | "Happy Clients" | "Clients Served" | "Years of Experience" | "Technology Professionals" | "Industries Served" | "Countries Served";

interface Partner {
  name: string;
  logo: PublicationImage;
  website?: string;
  category?: "Client" | "Partner";
  displayOrder?: number;
}

// Populate these collections with verified, publishable company information.
export const metrics: readonly { label: MetricLabel; value: string }[] = [];
export const partners: readonly Partner[] = [];
