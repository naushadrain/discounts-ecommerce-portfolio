import type { TeamMember, PublicationImage } from "./content";
export interface StaffProfile extends Omit<TeamMember,"department"> {
  department?: string; displayName?: string; biography?: string; coverImage?: PublicationImage;
  skills?: readonly string[]; specializations?: readonly string[]; qualifications?: readonly string[];
  certifications?: readonly string[]; professionalExperience?: readonly string[]; responsibilities?: readonly string[];
  professionalEmail?: string; relatedProjectSlugs?: readonly string[]; relatedArticleSlugs?: readonly string[];
  isLeadership?: boolean; isFeatured?: boolean; isActive: boolean; isPublished: boolean; publicationPermission: boolean;
  seoTitle?: string; seoDescription?: string;
}
