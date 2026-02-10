import { z } from 'zod';

export const registerSchema = z.object({
  fullName: z.string().min(2, 'Enter full name'),
  email: z.string().email('Enter a valid email'),
  whatsappNumber: z.string().min(8, 'Enter a valid WhatsApp number'),
  phone: z.string().optional().or(z.literal('')),
  institution: z.string().min(2, 'Institution is required'),
  grade: z.coerce.number().min(6).max(20),
  munExperience: z.coerce.number().min(0).max(99),
  committeePref1: z.string().min(1, 'Select committee preference 1'),
  committeePref2: z.string().min(1, 'Select committee preference 2'),
  portfolioPref1: z.string().optional(),
  portfolioPref2: z.string().optional(),
  paymentProofLink: z.string().url('Provide proof link').or(z.literal('')),
  justification: z.string().max(1200).optional(),
});

export const inquirySchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  message: z.string().min(10).max(1000),
});
