import "server-only";
import { contactSubmissionSchema } from "@/features/contact/schemas/contact.schema";
import type { ContactSubmission } from "@/features/contact/schemas/contact.schema";
import { getContactConfig } from "@/features/contact/server/contactConfig";
import {
  limitContact,
  privateDigest,
  verifyContactChallenge,
} from "@/features/contact/server/contactProtection";
import { sendEmail } from "@/lib/email/email.service";

function enquiryMessage(data: ContactSubmission) {
  return {
    subject: `Website enquiry — ${data.package}`,
    replyTo: data.email,
    text: [
      "New Visionary Venture enquiry",
      `Full name: ${data.name}`,
      `Business email: ${data.email}`,
      `Company or brand: ${data.company}`,
      `Website URL: ${data.website || "Not supplied"}`,
      `Industry: ${data.industry}`,
      `Preferred package: ${data.package}`,
      `Primary business challenge:\n${data.challenge}`,
      `Business objective:\n${data.objective}`,
      `Additional details:\n${data.details || "Not supplied"}`,
      `Enquiry context: ${data.context || "General enquiry"}`,
      `Custom engagement brief:\n${data.engagementBrief || "Not supplied"}`,
      "Privacy notice consent: Agreed",
      `Source: ${data.source}`,
    ].join("\n\n"),
  };
}

export async function submitContact(input: unknown, origin: string) {
  const result = contactSubmissionSchema.safeParse(input);
  if (!result.success || result.data.website_alt.trim())
    return {
      status: 422,
      body: { error: "Check the enquiry fields and verification." },
    };
  const config = getContactConfig();
  if (!config)
    return {
      status: 503,
      body: { error: "Message delivery is not configured." },
    };
  if (!config.origins.includes(origin))
    return { status: 403, body: { error: "Origin not allowed." } };
  try {
    const data = result.data;
    if (!(await verifyContactChallenge(config, data.turnstileToken, origin)))
      return {
        status: 422,
        body: { error: "Please complete verification again." },
      };
    const limit = await limitContact(config, data.email, data.turnstileToken);
    if (!limit.allowed)
      return {
        status: limit.replay ? 422 : 429,
        retryAfter: limit.retryAfter,
        body: {
          error: limit.replay
            ? "Please complete verification again."
            : "Too many enquiries. Please try again later.",
        },
      };
    const message = enquiryMessage(data);
    const key = `contact/${data.submissionId}/${privateDigest(config, JSON.stringify(message))}`;
    if (!(await sendEmail(config, message, key)))
      return {
        status: 502,
        body: { error: "Your enquiry could not be sent. Please try again." },
      };
    return { status: 200, body: { success: true } };
  } catch {
    return {
      status: 503,
      body: { error: "Your enquiry could not be sent. Please try again." },
    };
  }
}
