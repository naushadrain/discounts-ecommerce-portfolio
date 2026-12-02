import type { ProjectCategory } from "@/data/home-publication";

export interface PublicationImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface ContentEntry {
  id: string;
  slug: string;
  title: string;
  description: string;
}

export interface Service extends ContentEntry {
  category: "healthcare" | "technology";
}

export interface Industry extends ContentEntry {
  serviceSlugs: readonly string[];
}

export interface Product extends ContentEntry {
  features: readonly string[];
}

export interface Project extends ContentEntry {
  modules?: readonly string[];
  technologySlugs: readonly string[];
  category?: ProjectCategory;
  industry?: string;
  image?: PublicationImage;
}

export interface Technology extends ContentEntry {
  category: string;
  logo?: PublicationImage;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role?: string;
  company?: string;
  photo?: PublicationImage;
  rating?: 1 | 2 | 3 | 4 | 5;
}

export interface TeamMember {
  id: string;
  slug: string;
  name: string;
  role: string;
  bio: string;
  photo?: PublicationImage;
  linkedIn?: string;
  department?: "Executive Leadership" | "Management" | "Software Engineering" | "UI/UX Design" | "Mobile Development" | "Quality Assurance" | "DevOps and Infrastructure" | "Business Development";
  socialLinks?: readonly { label: string; href: string }[];
  displayOrder?: number;
}

export interface Faq {
  id: string;
  question: string;
  answer: string;
}
