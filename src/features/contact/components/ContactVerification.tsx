"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";

interface TurnstileApi {
  render(
    element: HTMLElement,
    options: {
      sitekey: string;
      action: string;
      theme: string;
      size: string;
      "response-field": boolean;
      callback: (token: string) => void;
      "expired-callback": () => void;
      "error-callback": () => boolean;
    },
  ): string;
  remove(id: string): void;
}

export function ContactVerification({
  siteKey,
  onToken,
  onFailure,
}: {
  siteKey: string;
  onToken: (token: string) => void;
  onFailure: () => void;
}) {
  const container = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const api = (window as Window & { turnstile?: TurnstileApi }).turnstile;
    if (!ready || !api || !container.current) return;
    let id: string;
    try {
      id = api.render(container.current, {
        sitekey: siteKey,
        action: "contact",
        theme: "light",
        size: "flexible",
        "response-field": false,
        callback: onToken,
        "expired-callback": () => onToken(""),
        "error-callback": () => {
          onToken("");
          onFailure();
          return true;
        },
      });
    } catch {
      onFailure();
      return;
    }
    return () => {
      try {
        api.remove(id);
      } catch {
        /* The widget may already have been removed. */
      }
    };
  }, [ready, siteKey, onToken, onFailure]);
  return (
    <>
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        onReady={() => setReady(true)}
        onError={onFailure}
      />
      <div ref={container} aria-label="Spam verification" />
    </>
  );
}
