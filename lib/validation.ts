import { z } from "zod";
export const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your name").max(80),
  email: z.string().trim().email("Enter a valid email address").max(120),
  subject: z.string().trim().max(120).optional().or(z.literal("")),
  message: z.string().trim().min(10, "Write at least 10 characters").max(3000),
  website: z.string().max(0).optional(), // honeypot: humans leave this empty
});
export type ContactInput = z.infer<typeof contactSchema>;
