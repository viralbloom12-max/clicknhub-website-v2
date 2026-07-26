import { z } from "zod";

export const SERVICE_OPTIONS = [
  "Web Development",
  "App Development",
  "E-commerce Development",
  "AI Development and Automation",
  "Digital Marketing",
  "SEO",
  "Social Media Marketing",
  "Branding",
  "UI/UX Design",
  "IT Outsourcing",
  "Other",
] as const;

export const TIMELINE_OPTIONS = [
  "ASAP",
  "2-4 Weeks",
  "1-2 Months",
  "3-6 Months",
  "6+ Months",
  "Not Sure Yet",
] as const;

export const consultationSchema = z.object({
  fullName: z.string().min(2, "Please enter your full name"),
  company: z.string().optional(),
  phone: z.string().min(6, "Please enter a valid phone number"),
  email: z.string().email("Please enter a valid email address"),
  service: z.enum(SERVICE_OPTIONS, {
    errorMap: () => ({ message: "Please select a service" }),
  }),
  timeline: z.enum(TIMELINE_OPTIONS, {
    errorMap: () => ({ message: "Please select a timeline" }),
  }),
  budget: z.number().min(500).max(100000),
  message: z.string().optional(),
  // Honeypot: real users leave this empty.
  website: z.string().max(0).optional(),
});

export type ConsultationValues = z.infer<typeof consultationSchema>;

export const contactSchema = z.object({
  fullName: z.string().min(2, "Please enter your full name"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().optional(),
  subject: z.string().optional(),
  message: z.string().min(10, "Please tell us a little more"),
  website: z.string().max(0).optional(),
});

export type ContactValues = z.infer<typeof contactSchema>;
