import "server-only";

export interface EmailDeliveryConfig {
  apiKey: string;
  from: string;
  to: string;
}
export interface EmailMessage {
  subject: string;
  text: string;
  replyTo: string;
}

/** Require provider acceptance; never log messages, credentials or provider errors. */
export async function sendEmail(
  config: EmailDeliveryConfig,
  message: EmailMessage,
  idempotencyKey: string,
): Promise<boolean> {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${config.apiKey}`,
      "Content-Type": "application/json",
      "Idempotency-Key": idempotencyKey,
    },
    body: JSON.stringify({
      from: `Visionary Venture <${config.from}>`,
      to: [config.to],
      reply_to: message.replyTo,
      subject: message.subject,
      text: message.text,
    }),
    cache: "no-store",
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) return false;
  const result: unknown = await response.json();
  return (
    typeof result === "object" &&
    result !== null &&
    "id" in result &&
    typeof result.id === "string" &&
    result.id.length > 0
  );
}
