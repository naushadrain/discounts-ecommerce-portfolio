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

interface Insight {
  title: string;
  category: string;
  excerpt: string;
  image: PublicationImage;
  publishedOn: string;
  readingMinutes: number;
  href: string;
}

// Populate these collections with verified, publishable company information.
export const metrics: readonly { label: MetricLabel; value: string }[] = [];
export const partners: readonly Partner[] = [];
export const insights: readonly Insight[] = [];

export const articles = insights.flatMap(({ href, title, excerpt }) => {
  const slug = /^\/blog\/([^/?#]+)\/?$/.exec(href)?.[1];
  return slug ? [{ id: slug, slug, title, description: excerpt }] : [];
});
