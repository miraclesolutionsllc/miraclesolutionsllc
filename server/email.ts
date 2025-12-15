import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  sendmail: true,
  newline: "unix",
  path: "/usr/sbin/sendmail",
});

interface JobApplicationEmailData {
  jobTitle: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address?: string;
  city?: string;
  state?: string;
  zipCode?: string;
  country?: string;
  visaCategory: string;
  linkedinUrl?: string;
  coverLetter?: string;
  resumeFileName: string;
  resumeFileData: string;
  ipAddress: string;
}

interface ContactInquiryEmailData {
  firstName: string;
  lastName: string;
  email: string;
  company?: string;
  service: string;
  message: string;
  ipAddress: string;
}

interface ServiceRequestEmailData {
  name: string;
  email: string;
  company?: string;
  serviceType: string;
  projectDescription: string;
  budget?: string;
  timeline?: string;
  ipAddress: string;
}

export async function sendJobApplicationEmail(data: JobApplicationEmailData): Promise<void> {
  const applicantName = `${data.firstName} ${data.lastName}`;
  
  const addressParts = [data.address, data.city, data.state, data.zipCode, data.country]
    .filter(Boolean)
    .join(", ");

  const emailBody = `
New Job Application Received

Position: ${data.jobTitle}

APPLICANT INFORMATION
---------------------
Name: ${applicantName}
Email: ${data.email}
Phone: ${data.phone}
${addressParts ? `Address: ${addressParts}` : ""}
IP Address: ${data.ipAddress}

WORK AUTHORIZATION
------------------
Visa Category: ${data.visaCategory}

${data.linkedinUrl ? `LinkedIn: ${data.linkedinUrl}` : ""}

${data.coverLetter ? `COVER LETTER\n------------\n${data.coverLetter}` : ""}

---
This application was submitted via the Miracle Solutions LLC careers page.
  `.trim();

  const resumeBuffer = Buffer.from(data.resumeFileData.replace(/^data:[^;]+;base64,/, ""), "base64");

  await transporter.sendMail({
    from: "careers@miraclesolutionsllc.com",
    to: "jobs@miraclesolutionsllc.com",
    subject: `New Job Application: ${data.jobTitle} - ${applicantName}`,
    text: emailBody,
    attachments: [
      {
        filename: data.resumeFileName,
        content: resumeBuffer,
      },
    ],
  });
}

export async function sendContactInquiryEmail(data: ContactInquiryEmailData): Promise<void> {
  const contactName = `${data.firstName} ${data.lastName}`;

  const emailBody = `
New Contact Inquiry Received

CONTACT INFORMATION
-------------------
Name: ${contactName}
Email: ${data.email}
${data.company ? `Company: ${data.company}` : ""}
IP Address: ${data.ipAddress}

SERVICE INTEREST
----------------
Service: ${data.service}

MESSAGE
-------
${data.message}

---
This inquiry was submitted via the Miracle Solutions LLC website contact form.
  `.trim();

  await transporter.sendMail({
    from: "website@miraclesolutionsllc.com",
    to: "info@miraclesolutionsllc.com",
    subject: `New Contact Inquiry: ${data.service} - ${contactName}`,
    text: emailBody,
  });
}

export async function sendServiceRequestEmail(data: ServiceRequestEmailData): Promise<void> {
  const emailBody = `
New Service Request Received

CLIENT INFORMATION
------------------
Name: ${data.name}
Email: ${data.email}
${data.company ? `Company: ${data.company}` : ""}
IP Address: ${data.ipAddress}

SERVICE DETAILS
---------------
Service Type: ${data.serviceType}
${data.budget ? `Budget: ${data.budget}` : ""}
${data.timeline ? `Timeline: ${data.timeline}` : ""}

PROJECT DESCRIPTION
-------------------
${data.projectDescription}

---
This request was submitted via the Miracle Solutions LLC website.
  `.trim();

  await transporter.sendMail({
    from: "website@miraclesolutionsllc.com",
    to: "info@miraclesolutionsllc.com",
    subject: `New Service Request: ${data.serviceType} - ${data.name}`,
    text: emailBody,
  });
}
