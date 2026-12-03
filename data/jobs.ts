import type { Job } from "@/types/job";
const records:readonly Job[]=[];
export function isOpen(job:Job, now=Date.now()) {
  return job.isPublished && job.status==="Open" && Date.parse(job.publishedAt)<=now &&
    (!job.applicationDeadline || now<Date.parse(job.applicationDeadline));
}
export function openJobs() {return records.filter(j=>j.slug!=="internships" && isOpen(j));}
