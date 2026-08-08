import { z } from "zod";

export const requestServiceSchema = z.object({
  service: z.enum(["Heating","Cooling","Indoor Air Quality","Installation / Replacement","Other"]),
  system: z.string().min(1, "Please choose a system"),
  preferredDate: z.string().min(1, "Please choose a preferred date"),
  timeWindow: z.enum(["Morning","Afternoon","Evening"]),
  firstName: z.string().min(2, "First name is required"),
  lastName: z.string().min(2, "Last name is required"),
  email: z.string().email("Enter a valid email"),
  phone: z.string().min(7, "Enter a valid phone number"),
  address: z.string().min(5, "Street address is required"),
  city: z.string().min(2, "City is required"),
  zip: z.string().regex(/^\d{5}(-\d{4})?$/, "Enter a valid ZIP code"),
  message: z.string().max(1000).optional().default(""),
  estimateLow: z.coerce.number().optional(),
  estimateHigh: z.coerce.number().optional()
});

export type RequestServiceValues = z.infer<typeof requestServiceSchema>;
