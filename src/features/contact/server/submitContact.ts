import "server-only";
import { contactSchema } from "@/features/contact/schemas/contact.schema";
import { getEmailDeliveryState } from "@/lib/email/email.service";

export function submitContact(input: unknown) {
  const result = contactSchema.safeParse(input);
  if (!result.success) {
    return {
      status: 422,
      body: { error: "Check the contact fields." },
    } as const;
  }
  return {
    status: 503,
    body: { error: getEmailDeliveryState().reason },
  } as const;
}
