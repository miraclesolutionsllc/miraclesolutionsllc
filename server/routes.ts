import type { Express } from "express";
import { createServer, type Server } from "http";
import { contactInquirySchema, serviceRequestSchema, jobApplicationSchema } from "@shared/schema";
import { sendJobApplicationEmail, sendContactInquiryEmail, sendServiceRequestEmail } from "./email";
import { getJobById } from "./jobs-data";

export async function registerRoutes(app: Express): Promise<Server> {
  // Health check / test endpoint
  app.get("/api/health", (_req, res) => {
    res.json({ 
      status: "ok", 
      timestamp: new Date().toISOString(),
      env: process.env.NODE_ENV || "unknown"
    });
  });

  // Contact form submission
  app.post("/api/contact", async (req, res) => {
    try {
      const ipAddress = req.headers["x-forwarded-for"] || req.socket.remoteAddress || "Unknown";
      const clientIp = Array.isArray(ipAddress) ? ipAddress[0] : ipAddress.split(",")[0].trim();
      
      const validatedData = contactInquirySchema.parse(req.body);
      
      await sendContactInquiryEmail({
        firstName: validatedData.firstName,
        lastName: validatedData.lastName,
        email: validatedData.email,
        company: validatedData.company || undefined,
        service: validatedData.service,
        message: validatedData.message,
        ipAddress: clientIp,
      });
      
      res.json({ success: true, message: "Your message has been sent successfully" });
    } catch (error) {
      res.status(400).json({ 
        success: false, 
        message: "Invalid request data",
        error: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  // Service request submission
  app.post("/api/service-request", async (req, res) => {
    try {
      const ipAddress = req.headers["x-forwarded-for"] || req.socket.remoteAddress || "Unknown";
      const clientIp = Array.isArray(ipAddress) ? ipAddress[0] : ipAddress.split(",")[0].trim();
      
      const validatedData = serviceRequestSchema.parse(req.body);
      
      await sendServiceRequestEmail({
        name: validatedData.name,
        email: validatedData.email,
        company: validatedData.company || undefined,
        serviceType: validatedData.serviceType,
        projectDescription: validatedData.projectDescription,
        budget: validatedData.budget || undefined,
        timeline: validatedData.timeline || undefined,
        ipAddress: clientIp,
      });
      
      res.json({ success: true, message: "Your service request has been submitted successfully" });
    } catch (error) {
      res.status(400).json({ 
        success: false, 
        message: "Invalid request data",
        error: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  // Submit job application (uses static job data + sends email)
  app.post("/api/jobs/:id/apply", async (req, res) => {
    try {
      const job = getJobById(req.params.id);
      if (!job) {
        return res.status(404).json({ 
          success: false, 
          message: "Job not found" 
        });
      }
      
      const ipAddress = req.headers["x-forwarded-for"] || req.socket.remoteAddress || "Unknown";
      const clientIp = Array.isArray(ipAddress) ? ipAddress[0] : ipAddress.split(",")[0].trim();
      
      const validatedData = jobApplicationSchema.parse({
        ...req.body,
        jobId: req.params.id
      });
      
      await sendJobApplicationEmail({
        jobTitle: job.title,
        firstName: validatedData.firstName,
        lastName: validatedData.lastName,
        email: validatedData.email,
        phone: validatedData.phone,
        address: validatedData.address || undefined,
        city: validatedData.city || undefined,
        state: validatedData.state || undefined,
        zipCode: validatedData.zipCode || undefined,
        country: validatedData.country || undefined,
        visaCategory: validatedData.visaCategory,
        linkedinUrl: validatedData.linkedinUrl || undefined,
        coverLetter: validatedData.coverLetter || undefined,
        resumeFileName: validatedData.resumeFileName,
        resumeFileData: validatedData.resumeFileData,
        ipAddress: clientIp,
      });
      
      res.json({ success: true, message: "Application submitted successfully" });
    } catch (error) {
      console.error("Job application error:", error);
      res.status(400).json({ 
        success: false, 
        message: "Failed to submit application. Please try again later.",
        error: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
