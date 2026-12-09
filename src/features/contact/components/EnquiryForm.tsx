"use client";

import { ArrowRight, ChevronDown } from "lucide-react";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";
import { z } from "zod";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { homeContactContent as content } from "@/content/contact";
import { EnquiryField } from "@/features/contact/components/EnquiryField";
import { ContactVerification } from "@/features/contact/components/ContactVerification";
import {
  contactSchema,
  type ContactInput,
} from "@/features/contact/schemas/contact.schema";
import styles from "@/features/contact/components/HomeContactSection.module.css";

/** Editable fields; delivery availability is checked at runtime without exposing secrets. */
export function EnquiryForm({
  idPrefix = "home-enquiry",
  selectedPackage = "",
  initialDetails = "",
  enquiryContext = "",
  engagementBrief = "",
}: {
  idPrefix?: "home-enquiry" | "contact-enquiry";
  selectedPackage?: string;
  initialDetails?: string;
  enquiryContext?: string;
  engagementBrief?: string;
}) {
  const packageValue =
    content.packages.find(
      (label) =>
        label === selectedPackage || label.startsWith(`${selectedPackage} (`),
    ) ?? "";
  const [configuration, setConfiguration] = useState<{
    available: boolean;
    siteKey: string | null;
  } | null>(null);
  const [pending, setPending] = useState(false);
  const [token, setToken] = useState("");
  const [verificationVersion, setVerificationVersion] = useState(0);
  const [detailsLength, setDetailsLength] = useState(initialDetails.length);
  const [errors, setErrors] = useState<
    Partial<Record<keyof ContactInput, string>>
  >({});
  const [feedback, setFeedback] = useState({ message: "", error: false });
  const busy = useRef(false);
  const attempt = useRef<{ signature: string; id: string } | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    async function loadConfiguration() {
      try {
        const response = await fetch("/api/contact", {
          cache: "no-store",
          signal: controller.signal,
        });
        if (!response.ok) return;
        const value: unknown = await response.json();
        const result = z
          .object({ available: z.boolean(), siteKey: z.string().nullable() })
          .safeParse(value);
        if (result.success && !controller.signal.aborted)
          setConfiguration(result.data);
      } catch {
        /* Keep fields editable and sending unavailable. */
      }
    }
    void loadConfiguration();
    return () => controller.abort();
  }, []);

  const verificationFailed = useCallback(() => {
    setToken("");
    setFeedback({ message: content.verificationNotice, error: true });
  }, []);
  const fieldFeedback = (field: keyof ContactInput) => ({
    "aria-invalid": Boolean(errors[field]),
    "aria-describedby": errors[field]
      ? `${idPrefix}-${field}-error`
      : undefined,
  });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const result = contactSchema.safeParse({
      name: data.get("name"),
      email: data.get("email"),
      company: data.get("company"),
      website: data.get("website"),
      industry: data.get("industry"),
      package: data.get("package"),
      challenge: data.get("challenge"),
      objective: data.get("objective"),
      details: data.get("details"),
      consent: data.get("consent") === "Agreed",
    });
    if (!result.success) {
      const issues: Partial<Record<keyof ContactInput, string>> = {};
      for (const issue of result.error.issues) {
        const key = issue.path[0];
        if (typeof key === "string" && key in contactSchema.shape)
          issues[key as keyof ContactInput] ??= issue.message;
      }
      setErrors(issues);
      setFeedback({ message: content.validationNotice, error: true });
      const first = Object.keys(issues)[0];
      const element = first ? form.elements.namedItem(first) : null;
      if (element instanceof HTMLElement) element.focus();
      return;
    }
    setErrors({});
    if (!configuration?.available || !token) {
      setFeedback({
        message: configuration?.available
          ? content.verificationNotice
          : content.statusNotice,
        error: true,
      });
      return;
    }
    const payload = {
      ...result.data,
      source: idPrefix === "home-enquiry" ? "home" : "contact",
      context: enquiryContext,
      engagementBrief,
    };
    const signature = JSON.stringify(payload);
    if (attempt.current?.signature !== signature)
      attempt.current = { signature, id: crypto.randomUUID() };
    busy.current = true;
    setPending(true);
    setFeedback({ message: "", error: false });
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...payload,
          website_alt: String(data.get("website_alt") ?? ""),
          turnstileToken: token,
          submissionId: attempt.current.id,
        }),
        signal: AbortSignal.timeout(25_000),
      });
      const body: unknown = await response.json();
      const outcome = z
        .object({
          success: z.boolean().optional(),
          error: z.string().optional(),
        })
        .safeParse(body);
      if (response.ok && outcome.success && outcome.data.success === true) {
        form.reset();
        setDetailsLength(initialDetails.length);
        attempt.current = null;
        setFeedback({ message: content.successNotice, error: false });
      } else {
        setFeedback({
          message:
            response.status === 429
              ? "Too many enquiries. Please try again later."
              : content.errorNotice,
          error: true,
        });
      }
    } catch {
      setFeedback({ message: content.errorNotice, error: true });
    } finally {
      busy.current = false;
      setPending(false);
      setToken("");
      setVerificationVersion((version) => version + 1);
    }
  }
  return (
    <form
      className={styles.form}
      aria-label={content.formLabel}
      aria-describedby={`${idPrefix}-status`}
      action="/api/contact"
      method="post"
      noValidate
      onSubmit={handleSubmit}
      aria-busy={pending}
    >
      <fieldset disabled={pending} className={styles.fields}>
        <legend className="sr-only">{content.fieldsLegend}</legend>
        <EnquiryField
          id={`${idPrefix}-name`}
          label={content.fields.name}
          error={errors.name}
          required
        >
          <Input
            className={styles.control}
            id={`${idPrefix}-name`}
            name="name"
            maxLength={100}
            {...fieldFeedback("name")}
            autoComplete="name"
            required
          />
        </EnquiryField>
        <EnquiryField
          id={`${idPrefix}-email`}
          label={content.fields.email}
          error={errors.email}
          required
        >
          <Input
            className={styles.control}
            id={`${idPrefix}-email`}
            name="email"
            maxLength={254}
            {...fieldFeedback("email")}
            type="email"
            autoComplete="email"
            required
          />
        </EnquiryField>
        <EnquiryField
          id={`${idPrefix}-company`}
          label={content.fields.company}
          error={errors.company}
          required
        >
          <Input
            className={styles.control}
            id={`${idPrefix}-company`}
            name="company"
            maxLength={150}
            {...fieldFeedback("company")}
            autoComplete="organization"
            required
          />
        </EnquiryField>
        <EnquiryField
          id={`${idPrefix}-website`}
          label={content.fields.website}
          error={errors.website}
        >
          <Input
            className={styles.control}
            id={`${idPrefix}-website`}
            name="website"
            maxLength={2048}
            {...fieldFeedback("website")}
            type="url"
            autoComplete="url"
            placeholder={content.websitePlaceholder}
          />
        </EnquiryField>
        <EnquiryField
          id={`${idPrefix}-industry`}
          label={content.fields.industry}
          error={errors.industry}
          required
        >
          <div className={styles.selectFrame}>
            <select
              className={styles.control}
              id={`${idPrefix}-industry`}
              name="industry"
              {...fieldFeedback("industry")}
              defaultValue=""
              required
            >
              <option value="" disabled>
                {content.industryPlaceholder}
              </option>
              {content.industries.map((industry) => (
                <option key={industry} value={industry}>
                  {industry}
                </option>
              ))}
            </select>
            <ChevronDown aria-hidden="true" />
          </div>
        </EnquiryField>
        <EnquiryField
          id={`${idPrefix}-package`}
          label={content.fields.package}
          error={errors.package}
          required
        >
          <div className={styles.selectFrame}>
            <select
              className={styles.control}
              id={`${idPrefix}-package`}
              name="package"
              {...fieldFeedback("package")}
              defaultValue={packageValue}
              required
            >
              <option value="" disabled>
                {content.packagePlaceholder}
              </option>
              {content.packages.map((plan) => (
                <option key={plan} value={plan}>
                  {plan}
                </option>
              ))}
            </select>
            <ChevronDown aria-hidden="true" />
          </div>
        </EnquiryField>
        <EnquiryField
          id={`${idPrefix}-challenge`}
          label={content.fields.challenge}
          error={errors.challenge}
          required
          wide
        >
          <Input
            className={styles.control}
            id={`${idPrefix}-challenge`}
            name="challenge"
            maxLength={1000}
            {...fieldFeedback("challenge")}
            required
          />
        </EnquiryField>
        <EnquiryField
          id={`${idPrefix}-objective`}
          label={content.fields.objective}
          error={errors.objective}
          required
          wide
        >
          <Input
            className={styles.control}
            id={`${idPrefix}-objective`}
            name="objective"
            maxLength={1000}
            {...fieldFeedback("objective")}
            required
          />
        </EnquiryField>
        <EnquiryField
          id={`${idPrefix}-details`}
          label={content.fields.details}
          error={errors.details}
          wide
        >
          <Textarea
            className={`${styles.control} ${styles.textarea}`}
            id={`${idPrefix}-details`}
            name="details"
            {...fieldFeedback("details")}
            defaultValue={initialDetails}
            rows={4}
            maxLength={content.detailsLimit}
            aria-describedby={`${idPrefix}-details-count${errors.details ? ` ${idPrefix}-details-error` : ""}`}
            onChange={(event) => setDetailsLength(event.target.value.length)}
          />
          <p id={`${idPrefix}-details-count`} className={styles.counter}>
            {detailsLength}/{content.detailsLimit}
          </p>
        </EnquiryField>
        <label className={styles.consent}>
          <input
            type="checkbox"
            name="consent"
            value="Agreed"
            required
            {...fieldFeedback("consent")}
          />
          <span>{content.consent}</span>
        </label>
        {errors.consent ? (
          <p
            id={`${idPrefix}-consent-error`}
            className={`${styles.error} ${styles.wideField}`}
          >
            {errors.consent}
          </p>
        ) : null}
        <div className={styles.honeypot} aria-hidden="true">
          <label htmlFor={`${idPrefix}-website-alt`}>
            Leave this field empty
          </label>
          <input
            id={`${idPrefix}-website-alt`}
            name="website_alt"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>
        {configuration?.available && configuration.siteKey ? (
          <div className={styles.wideField}>
            <ContactVerification
              key={verificationVersion}
              siteKey={configuration.siteKey}
              onToken={setToken}
              onFailure={verificationFailed}
            />
          </div>
        ) : null}
        <div className={styles.submitRow}>
          <button
            className={styles.submit}
            type="submit"
            disabled={!configuration?.available || !token || pending}
          >
            {pending ? content.pendingLabel : content.submitLabel}
            <ArrowRight aria-hidden="true" />
          </button>
        </div>
      </fieldset>
      <p
        id={`${idPrefix}-status`}
        className={styles.status}
        role={feedback.error ? "alert" : "status"}
      >
        {feedback.message ||
          (configuration?.available
            ? content.readyNotice
            : content.statusNotice)}
      </p>
      <noscript>
        <p className={styles.status}>{content.noScriptNotice}</p>
      </noscript>
    </form>
  );
}
