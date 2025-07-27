import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactInquirySchema, insertServiceRequestSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Contact form submission
  app.post("/api/contact", async (req, res) => {
    try {
      const validatedData = insertContactInquirySchema.parse(req.body);
      const inquiry = await storage.createContactInquiry(validatedData);
      res.json({ success: true, id: inquiry.id });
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
      const validatedData = insertServiceRequestSchema.parse(req.body);
      const request = await storage.createServiceRequest(validatedData);
      res.json({ success: true, id: request.id });
    } catch (error) {
      res.status(400).json({ 
        success: false, 
        message: "Invalid request data",
        error: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  // Get contact inquiries (for admin purposes)
  app.get("/api/contact-inquiries", async (_req, res) => {
    try {
      const inquiries = await storage.getContactInquiries();
      res.json(inquiries);
    } catch (error) {
      res.status(500).json({ 
        success: false, 
        message: "Failed to fetch inquiries" 
      });
    }
  });

  // Get service requests (for admin purposes)
  app.get("/api/service-requests", async (_req, res) => {
    try {
      const requests = await storage.getServiceRequests();
      res.json(requests);
    } catch (error) {
      res.status(500).json({ 
        success: false, 
        message: "Failed to fetch service requests" 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
