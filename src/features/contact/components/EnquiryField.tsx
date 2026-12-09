import type { ReactNode } from "react";
import styles from "@/features/contact/components/HomeContactSection.module.css";

interface EnquiryFieldProps {
  id: string;
  label: string;
  required?: boolean;
  wide?: boolean;
  children: ReactNode;
  error?: string;
}

export function EnquiryField({
  id,
  label,
  required = false,
  wide = false,
  children,
  error,
}: EnquiryFieldProps) {
  return (
    <div className={wide ? styles.wideField : styles.field}>
      <label className={styles.label} htmlFor={id}>
        {label}
        {required ? " *" : null}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className={styles.error}>
          {error}
        </p>
      ) : null}
    </div>
  );
}
