export interface Job {
  id:string; slug:string; title:string; department:string; employmentType:"Full-time"|"Part-time"|"Contract"|"Internship";
  workplaceType?:"On-site"|"Remote"|"Hybrid"; location?:string; experienceLevel?:string; experienceRequirements?:string;
  numberOfOpenings?:number; shortDescription:string; overview?:string; responsibilities?:readonly string[];
  requiredQualifications?:readonly string[]; preferredQualifications?:readonly string[]; technicalSkills?:readonly string[];
  benefits?:readonly string[]; salaryRange?:string; currency?:string; applicationDeadline?:string; publishedAt:string;
  applicationMethod?:"external"|"email"|"online"; applicationUrl?:string; applicationEmail?:string;
  applicantNotice?:string; requireExpectedSalary?:boolean; status:"Draft"|"Open"|"Closed"|"Archived"; isPublished:boolean;
  isFeatured?:boolean; seoTitle?:string; seoDescription?:string;
}
