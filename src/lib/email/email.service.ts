import "server-only";

/** No delivery provider is configured. Never report delivery success. */
export function getEmailDeliveryState() {
  return {
    available: false,
    reason: "Message delivery is not configured.",
  } as const;
}
