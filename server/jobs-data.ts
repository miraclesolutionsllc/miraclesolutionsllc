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

export const cppDeveloperJob: Job = {
  id: "cpp-developer",
  title: "C++ Developer / Software Developer",
  location: "Remote / On-site",
  region: "Remote",
  department: "Engineering",
  employmentType: "full-time",
  salary: "$120,000 - $160,000",
  description: "We are seeking an experienced C++ Developer to join our software development team.",
  requirements: "3+ years of professional experience in C++ development",
  isActive: true,
};

export const mobileDeveloperJob: Job = {
  id: "mobile-developer",
  title: "Mobile Developer",
  location: "Remote / Hybrid",
  region: "Remote",
  department: "Engineering",
  employmentType: "full-time",
  salary: "$110,000 - $150,000",
  description: "We are looking for a talented Mobile Developer to create and maintain high-quality mobile applications.",
  requirements: "2+ years of experience in mobile application development",
  isActive: true,
};

export const allJobs: Job[] = [cppDeveloperJob, mobileDeveloperJob];

export function getJobById(id: string): Job | undefined {
  return allJobs.find((job) => job.id === id && job.isActive);
}
