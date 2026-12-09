import { z } from "zod";
import { homeContactContent } from "@/content/contact";

const line = (min: number, max: number) =>
  z
    .string()
    .trim()
    .min(min, `Enter at least ${min} characters.`)
    .max(max, `Use ${max} characters or fewer.`)
    .regex(/^[^\r\n]*$/, "Use a single line.");

/** The nine source fields, validated identically in the browser and server. */
export const contactSchema = z
  .object({
    name: line(2, 100),
    email: z
      .string()
      .trim()
      .pipe(z.email("Enter a valid email address.").max(254)),
    company: line(2, 150),
    website: z
      .string()
      .trim()
      .max(2048)
      .refine((value) => {
        if (!value) return true;
        try {
          const url = new URL(value);
          return (
            ["https:", "http:"].includes(url.protocol) &&
            !url.username &&
            !url.password
          );
        } catch {
          return false;
        }
      }, "Enter a complete http:// or https:// website URL."),
    industry: z.enum(homeContactContent.industries, {
      error: "Choose an industry.",
    }),
    package: z.enum(homeContactContent.packages, {
      error: "Choose a package.",
    }),
    challenge: line(5, 1000),
    objective: line(5, 1000),
    details: z
      .string()
      .trim()
      .max(homeContactContent.detailsLimit, "Use 500 characters or fewer."),
    consent: z.literal(true, { error: "Please agree to the privacy notice." }),
  })
  .strict();

export type ContactInput = z.infer<typeof contactSchema>;

export const contactSubmissionSchema = contactSchema.extend({
  source: z.enum(["home", "contact"]),
  context: z.string().trim().max(200),
  engagementBrief: z.string().trim().max(2000),
  website_alt: z.string().max(200),
  turnstileToken: z.string().min(1).max(2048),
  submissionId: z.uuid(),
});
export type ContactSubmission = z.infer<typeof contactSubmissionSchema>;
