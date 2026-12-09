"use client";

import { useState } from "react";
import {
  customEngagementPreferences,
  pricingPageContent,
} from "@/content/pricing";
import styles from "@/features/pricing/components/PricingPage.module.css";

interface ServiceOption {
  id: string;
  title: string;
  description: string;
}

export function CustomPackageBuilder({
  options,
}: {
  options: readonly ServiceOption[];
}) {
  const content = pricingPageContent.custom;
  const [selected, setSelected] = useState<string[]>([]);
  const [preference, setPreference] = useState<string>(
    customEngagementPreferences[0].id,
  );
  const chosen = options.filter((option) => selected.includes(option.id));
  function toggle(id: string) {
    setSelected((current) =>
      current.includes(id)
        ? current.filter((value) => value !== id)
        : [...current, id],
    );
  }
  return (
    <form
      method="get"
      action="/contact"
      aria-label={content.formLabel}
      onReset={() => {
        setSelected([]);
        setPreference(customEngagementPreferences[0].id);
      }}
    >
      <input type="hidden" name="package" value="custom" />
      <div className={styles.builderLayout}>
        <fieldset
          className={styles.scopeChoices}
          aria-describedby="custom-scope-hint"
        >
          <legend className={styles.builderTitle}>{content.scopeLabel}</legend>
          <p id="custom-scope-hint" className={styles.note}>
            {content.scopeHint}
          </p>
          <div className={styles.serviceChoices}>
            {options.map((option) => (
              <label className={styles.serviceChoice} key={option.id}>
                <input
                  type="checkbox"
                  name="scope"
                  value={option.id}
                  checked={selected.includes(option.id)}
                  onChange={() => toggle(option.id)}
                />
                <span>
                  <strong>{option.title}</strong>
                  <span>{option.description}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>
        <div className={styles.brief}>
          <label htmlFor="custom-cadence" className={styles.label}>
            {content.cadenceLabel}
          </label>
          <select
            id="custom-cadence"
            name="cadence"
            value={preference}
            onChange={(event) => setPreference(event.target.value)}
          >
            {customEngagementPreferences.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </select>
          <h3 className={styles.builderTitle}>{content.summaryLabel}</h3>
          <div
            aria-live="polite"
            aria-atomic="true"
            className={styles.briefSelection}
          >
            {chosen.length ? (
              <ul role="list">
                {chosen.map((option) => (
                  <li key={option.id}>{option.title}</li>
                ))}
              </ul>
            ) : (
              <p>{content.emptySummary}</p>
            )}
          </div>
          <p className={styles.quoteLabel}>{content.quoteLabel}</p>
          <p className={styles.note}>{content.scopeNote}</p>
          <button
            type="submit"
            className={styles.primaryAction}
            data-interactive-action
          >
            {content.actionLabel}
          </button>
          <button type="reset" className={styles.resetAction}>
            {content.resetLabel}
          </button>
        </div>
      </div>
    </form>
  );
}
