import { z } from 'zod';

export const enquirySchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(100),
  phone: z.string().min(10, "Valid phone number is required").max(15),
  email: z.string().email("Valid email address is required"),
  message: z.string().min(10, "Message must be at least 10 characters").max(1000),
  
  // Honeypot field (anti-spam, must remain empty)
  subjectHp: z.string().max(0, "Bot detected").optional()
});

export type EnquiryFormData = z.infer<typeof enquirySchema>;

