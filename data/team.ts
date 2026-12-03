import type { StaffProfile } from "@/types/team";
const members: readonly StaffProfile[] = [];
export const team = members.filter(m => m.isActive && m.isPublished && m.publicationPermission)
  .sort((a,b) => (a.displayOrder ?? Infinity) - (b.displayOrder ?? Infinity));
