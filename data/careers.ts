// Preserve the original directory import for existing consumers.
export { openJobs as getOpenings } from "./jobs";
import { openJobs } from "./jobs";
export const openings = openJobs();
