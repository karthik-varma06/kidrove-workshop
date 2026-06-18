import { z } from "zod";

export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Name is required"),
  email: z.string().trim().email("Valid email is required"),
  phone: z.string().trim().min(8, "Phone number is required")
});

export type EnquiryInput = z.infer<typeof enquirySchema>;
