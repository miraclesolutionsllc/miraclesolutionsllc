import { cppDeveloperJob } from "./cpp-developer";
import { mobileDeveloperJob } from "./mobile-developer";

export interface Job {
  id: string;
  title: string;
  location: string;
  region: string;
  department: string;
  employmentType: string;
  salary: string;
  description: string;
  requirements: string;
  isActive: boolean;
}

export const allJobs: Job[] = [cppDeveloperJob, mobileDeveloperJob];

export function searchJobs(query: string): Job[] {
  if (!query.trim()) {
    return allJobs.filter((job) => job.isActive);
  }

  const searchTerms = query.toLowerCase().trim().split(/\s+/);

  return allJobs.filter((job) => {
    if (!job.isActive) return false;

    const searchableText = [
      job.title,
      job.description,
      job.requirements,
      job.location,
      job.department,
    ]
      .join(" ")
      .toLowerCase();

    return searchTerms.every((term) => searchableText.includes(term));
  });
}

export function getJobById(id: string): Job | undefined {
  return allJobs.find((job) => job.id === id && job.isActive);
}

export { cppDeveloperJob, mobileDeveloperJob };
