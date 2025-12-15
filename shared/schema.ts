import { z } from "zod";

export const contactInquirySchema = z.object({
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  email: z.string().email(),
  company: z.string().nullable().optional(),
  service: z.string().min(1),
  message: z.string().min(1),
});

export const serviceRequestSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  company: z.string().nullable().optional(),
  serviceType: z.string().min(1),
  projectDescription: z.string().min(1),
  budget: z.string().nullable().optional(),
  timeline: z.string().nullable().optional(),
});

export const jobApplicationSchema = z.object({
  jobId: z.string(),
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  email: z.string().email(),
  phone: z.string().min(1),
  address: z.string().nullable().optional(),
  city: z.string().nullable().optional(),
  state: z.string().nullable().optional(),
  zipCode: z.string().nullable().optional(),
  country: z.string().nullable().optional(),
  visaCategory: z.string().min(1),
  resumeFileName: z.string().min(1),
  resumeFileData: z.string().min(1),
  coverLetter: z.string().nullable().optional(),
  linkedinUrl: z.string().nullable().optional(),
});

export type ContactInquiry = z.infer<typeof contactInquirySchema>;
export type ServiceRequest = z.infer<typeof serviceRequestSchema>;
export type JobApplication = z.infer<typeof jobApplicationSchema>;
