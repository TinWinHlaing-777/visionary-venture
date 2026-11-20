import { z } from "zod";

/** Provisional fields; reconcile with the source design before activation. */
export const contactSchema = z
  .object({
    name: z.string().trim().min(2, "Enter at least 2 characters.").max(100),
    email: z.email("Enter a valid email address.").max(254),
    subject: z.string().trim().min(3, "Enter at least 3 characters.").max(150),
    message: z
      .string()
      .trim()
      .min(20, "Enter at least 20 characters.")
      .max(5000),
  })
  .strict();

export type ContactInput = z.infer<typeof contactSchema>;
