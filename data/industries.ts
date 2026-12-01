import { healthcareServices } from "@/data/services";
import type { Industry } from "@/types/content";

export const industries: readonly Industry[] = [
  {
    id: "healthcare",
    slug: "healthcare",
    title: "Healthcare",
    description: "Software for healthcare providers, hospitals, and pharmacies.",
    serviceSlugs: healthcareServices.map(({ slug }) => slug),
  },
];
