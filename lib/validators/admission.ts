import { z } from 'zod';

export const admissionSchema = z.object({
  // Student
  studentName: z.string().min(2, "Student full name is required").max(100),
  dob: z.string().min(1, "Date of birth is required"),
  gender: z.enum(["Male", "Female", "Other"], {
    errorMap: () => ({ message: "Please select a gender" })
  }),

  // Parent / Guardian
  parentName: z.string().min(2, "Parent/Guardian name is required").max(100),
  parentPhone: z.string().min(10, "Valid 10-digit phone number is required").max(15),
  parentWhatsapp: z.string().min(10, "Valid 10-digit WhatsApp number is required").max(15),
  parentEmail: z.string().email("Valid email address is required"),
  address: z.string().min(5, "Complete address is required").max(300),

  // Training
  programInterest: z.string().min(1, "Please select a preferred program"),
  previousExperience: z.string().optional(),
  medicalNotes: z.string().optional(),
  hearAboutUs: z.string().optional(),
  consentAgreed: z.boolean().refine(val => val === true, {
    message: "You must accept the academy training guidelines and consent"
  }),

  // Honeypot field (anti-spam, must remain empty)
  websiteUrl: z.string().max(0, "Bot detected").optional()
});

export type AdmissionFormData = z.infer<typeof admissionSchema>;

